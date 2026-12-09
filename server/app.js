import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import { db, initDb } from './db.js';

initDb();

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@vapao.vercel.app').toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@123';
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'vapao-winter-bhapa-secret-2026';

function signAdminToken(email) {
  const payload = Buffer.from(
    JSON.stringify({ email, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', ADMIN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', ADMIN_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.email || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  const user = verifyAdminToken(token);
  if (!user) {
    return res.status(401).json({
      error: 'Unauthorized',
      message_bn: 'অ্যাডমিন লগইন প্রয়োজন',
      message_en: 'Admin authentication required',
    });
  }
  req.adminUser = user;
  next();
}

export const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'Vapao SQLite API' });
});

// Get all products with variants and addons
app.get('/api/products', (_req, res) => {
  const products = db.prepare('SELECT * FROM products WHERE active = 1 ORDER BY id ASC').all();
  const variants = db.prepare('SELECT * FROM product_variants ORDER BY id ASC').all();
  const addons = db.prepare('SELECT * FROM addons ORDER BY id ASC').all();

  const variantsByProduct = {};
  for (const v of variants) {
    if (!variantsByProduct[v.product_id]) variantsByProduct[v.product_id] = [];
    variantsByProduct[v.product_id].push(v);
  }

  const enriched = products.map((p) => ({
    ...p,
    variants: variantsByProduct[p.id] || [],
    addons: addons.filter((a) => a.category_scope === 'all' || a.category_scope === p.category),
  }));

  res.json({ products: enriched, addons });
});

// Validate promo code
app.post('/api/promos/validate', (req, res) => {
  const { code, subtotal } = req.body || {};
  const cleanCode = String(code || '').trim().toUpperCase();
  if (!cleanCode) {
    return res.status(400).json({ valid: false, message_bn: 'প্রোমো কোড লিখুন', message_en: 'Enter a promo code' });
  }
  const promo = db.prepare('SELECT * FROM promo_codes WHERE code = ? AND active = 1').get(cleanCode);
  if (!promo) {
    return res.status(404).json({ valid: false, message_bn: 'অকার্যকর প্রোমো কোড', message_en: 'Invalid promo code' });
  }
  if ((subtotal || 0) < promo.min_order) {
    return res.status(400).json({
      valid: false,
      message_bn: `সর্বনিম্ন ৳${promo.min_order} অর্ডার প্রয়োজন`,
      message_en: `Minimum order of ৳${promo.min_order} required`,
    });
  }
  const discount =
    promo.discount_type === 'percent'
      ? Math.round(((subtotal || 0) * promo.discount_value) / 100)
      : promo.discount_value;

  res.json({ valid: true, promo, discount });
});

// Get saved addresses
app.get('/api/addresses', (_req, res) => {
  const addresses = db.prepare('SELECT * FROM addresses ORDER BY is_default DESC, id ASC').all();
  res.json({ addresses });
});

// Create saved address
app.post('/api/addresses', (req, res) => {
  const { label_bn, label_en, area, details, phone, is_default } = req.body || {};
  if (!area || !details || !phone) {
    return res.status(400).json({ error: 'area, details, and phone are required' });
  }
  if (is_default) {
    db.prepare('UPDATE addresses SET is_default = 0').run();
  }
  const info = db
    .prepare('INSERT INTO addresses (label_bn, label_en, area, details, phone, is_default) VALUES (?, ?, ?, ?, ?, ?)')
    .run(label_bn || 'অন্যান্য', label_en || 'Other', area, details, phone, is_default ? 1 : 0);
  const created = db.prepare('SELECT * FROM addresses WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json({ address: created });
});

// List all orders (with items)
app.get('/api/orders', (_req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY id DESC').all();
  const items = db.prepare('SELECT * FROM order_items ORDER BY id ASC').all();
  const itemsByOrder = {};
  for (const item of items) {
    if (!itemsByOrder[item.order_id]) itemsByOrder[item.order_id] = [];
    itemsByOrder[item.order_id].push({
      ...item,
      addons: JSON.parse(item.addons_json || '[]'),
    });
  }
  const enriched = orders.map((o) => ({
    ...o,
    address: JSON.parse(o.address_json || '{}'),
    items: itemsByOrder[o.id] || [],
  }));
  res.json({ orders: enriched });
});

// Create a new order (transactional + decrements Ready-to-Cook stock)
app.post('/api/orders', (req, res) => {
  const {
    customer_name,
    customer_phone,
    address,
    delivery_slot,
    payment_method,
    promo_code,
    items,
  } = req.body || {};

  if (!customer_name || !customer_phone || !address || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Missing required order fields' });
  }

  try {
    db.exec('BEGIN');

    let subtotal = 0;
    const resolvedItems = [];

    for (const item of items) {
      const product = db.prepare('SELECT * FROM products WHERE id = ?').get(item.product_id);
      const variant = db
        .prepare('SELECT * FROM product_variants WHERE id = ? AND product_id = ?')
        .get(item.variant_id, item.product_id);

      if (!product || !variant) {
        throw new Error(`Invalid product or variant for item ${item.product_id}`);
      }

      const qty = Math.max(1, Number(item.quantity) || 1);
      if (product.category === 'ready-to-cook' && variant.stock_qty < qty) {
        throw new Error(`Insufficient stock for ${product.name_en} (${variant.label_en})`);
      }

      const addonIds = Array.isArray(item.addon_ids) ? item.addon_ids : [];
      const resolvedAddons = [];
      let addonsUnitSum = 0;
      for (const aid of addonIds) {
        const addon = db.prepare('SELECT * FROM addons WHERE id = ?').get(aid);
        if (addon) {
          resolvedAddons.push({ id: addon.id, name_bn: addon.name_bn, name_en: addon.name_en, price: addon.price });
          addonsUnitSum += addon.price;
        }
      }

      const unitTotal = variant.price + addonsUnitSum;
      const lineTotal = unitTotal * qty;
      subtotal += lineTotal;

      if (product.category === 'ready-to-cook') {
        db.prepare('UPDATE product_variants SET stock_qty = stock_qty - ? WHERE id = ?').run(qty, variant.id);
      }

      resolvedItems.push({
        product_id: product.id,
        product_name_bn: product.name_bn,
        product_name_en: product.name_en,
        category: product.category,
        variant_id: variant.id,
        variant_key: variant.variant_key,
        variant_label_bn: variant.label_bn,
        variant_label_en: variant.label_en,
        quantity: qty,
        unit_price: variant.price,
        addons_json: JSON.stringify(resolvedAddons),
        line_total: lineTotal,
      });
    }

    let discount = 0;
    const cleanPromo = String(promo_code || '').trim().toUpperCase();
    if (cleanPromo) {
      const promo = db.prepare('SELECT * FROM promo_codes WHERE code = ? AND active = 1').get(cleanPromo);
      if (promo && subtotal >= promo.min_order) {
        discount =
          promo.discount_type === 'percent'
            ? Math.round((subtotal * promo.discount_value) / 100)
            : promo.discount_value;
      }
    }

    const deliveryFee = subtotal >= 600 ? 0 : delivery_slot === 'instant' ? 40 : 30;
    const total = Math.max(0, subtotal - discount + deliveryFee);
    const orderNumber = `VP-2026-${Math.floor(1050 + Math.random() * 8900)}`;

    const riders = [
      { name: 'রহিম উদ্দিন (Rahim Uddin)', phone: '+880 1712-345678' },
      { name: 'তানভীর হাসান (Tanvir Hasan)', phone: '+880 1814-224466' },
      { name: 'সাকিব আল মামুন (Sakib Al Mamun)', phone: '+880 1911-556677' },
    ];
    const rider = riders[Math.floor(Math.random() * riders.length)];

    const orderInfo = db
      .prepare(`
        INSERT INTO orders (order_number, customer_name, customer_phone, address_json, delivery_slot, payment_method, promo_code, subtotal, delivery_fee, discount, total, status, rider_name, rider_phone)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?, ?)
      `)
      .run(
        orderNumber,
        customer_name,
        customer_phone,
        JSON.stringify(address),
        delivery_slot || 'instant',
        payment_method || 'cod',
        cleanPromo,
        subtotal,
        deliveryFee,
        discount,
        total,
        rider.name,
        rider.phone
      );

    const orderId = orderInfo.lastInsertRowid;
    const insertItem = db.prepare(`
      INSERT INTO order_items (order_id, product_id, product_name_bn, product_name_en, category, variant_id, variant_key, variant_label_bn, variant_label_en, quantity, unit_price, addons_json, line_total)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const ri of resolvedItems) {
      insertItem.run(
        orderId,
        ri.product_id,
        ri.product_name_bn,
        ri.product_name_en,
        ri.category,
        ri.variant_id,
        ri.variant_key,
        ri.variant_label_bn,
        ri.variant_label_en,
        ri.quantity,
        ri.unit_price,
        ri.addons_json,
        ri.line_total
      );
    }

    db.exec('COMMIT');

    const createdOrder = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    const createdItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);

    res.status(201).json({
      order: {
        ...createdOrder,
        address: JSON.parse(createdOrder.address_json),
        items: createdItems.map((it) => ({ ...it, addons: JSON.parse(it.addons_json || '[]') })),
      },
    });
  } catch (err) {
    db.exec('ROLLBACK');
    res.status(400).json({ error: err.message || 'Failed to place order' });
  }
});

// Admin Login
app.post('/api/admin/login', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    return res.status(401).json({
      error: 'Invalid credentials',
      message_bn: 'ভুল ইউজার আইডি বা পাসওয়ার্ড',
      message_en: 'Invalid User ID or Password',
    });
  }
  const token = signAdminToken(email);
  res.json({ token, user: { email } });
});

app.get('/api/admin/me', requireAdmin, (req, res) => {
  res.json({ authenticated: true, user: { email: req.adminUser.email } });
});

// Admin: Update order status
app.patch('/api/admin/orders/:id/status', requireAdmin, (req, res) => {
  const { status } = req.body || {};
  const allowed = ['confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  const info = db
    .prepare("UPDATE orders SET status = ?, updated_at = datetime('now') WHERE id = ?")
    .run(status, Number(req.params.id));

  if (info.changes === 0) {
    return res.status(404).json({ error: 'Order not found' });
  }
  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(Number(req.params.id));
  res.json({ order: { ...updated, address: JSON.parse(updated.address_json || '{}') } });
});

// Admin: Update variant stock
app.patch('/api/admin/variants/:id/stock', requireAdmin, (req, res) => {
  const stockQty = Math.max(0, Number(req.body?.stock_qty));
  if (Number.isNaN(stockQty)) {
    return res.status(400).json({ error: 'Invalid stock_qty' });
  }
  const info = db
    .prepare('UPDATE product_variants SET stock_qty = ? WHERE id = ?')
    .run(stockQty, Number(req.params.id));

  if (info.changes === 0) {
    return res.status(404).json({ error: 'Variant not found' });
  }
  const updated = db.prepare('SELECT * FROM product_variants WHERE id = ?').get(Number(req.params.id));
  res.json({ variant: updated });
});
