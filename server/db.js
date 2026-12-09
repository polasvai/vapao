import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const DB_PATH = IS_SERVERLESS ? '/tmp/vapao.db' : path.join(__dirname, 'vapao.db');

export const db = new DatabaseSync(DB_PATH);

export function initDb() {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL CHECK(category IN ('ready-to-eat', 'ready-to-cook')),
      name_bn TEXT NOT NULL,
      name_en TEXT NOT NULL,
      description_bn TEXT NOT NULL,
      description_en TEXT NOT NULL,
      image_url TEXT NOT NULL,
      badge_bn TEXT DEFAULT '',
      badge_en TEXT DEFAULT '',
      is_popular INTEGER DEFAULT 0,
      is_combo INTEGER DEFAULT 0,
      prep_time_bn TEXT DEFAULT '৩০–৪৫ মিনিট',
      prep_time_en TEXT DEFAULT '30–45 mins',
      active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS product_variants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      variant_key TEXT NOT NULL,
      label_bn TEXT NOT NULL,
      label_en TEXT NOT NULL,
      serving_info_bn TEXT NOT NULL,
      serving_info_en TEXT NOT NULL,
      price INTEGER NOT NULL,
      stock_qty INTEGER NOT NULL DEFAULT 50
    );

    CREATE TABLE IF NOT EXISTS addons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_scope TEXT NOT NULL CHECK(category_scope IN ('ready-to-eat', 'ready-to-cook', 'all')),
      name_bn TEXT NOT NULL,
      name_en TEXT NOT NULL,
      price INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS promo_codes (
      code TEXT PRIMARY KEY,
      discount_type TEXT NOT NULL CHECK(discount_type IN ('percent', 'fixed')),
      discount_value INTEGER NOT NULL,
      min_order INTEGER NOT NULL DEFAULT 0,
      label_bn TEXT NOT NULL,
      label_en TEXT NOT NULL,
      active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS addresses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      label_bn TEXT NOT NULL,
      label_en TEXT NOT NULL,
      area TEXT NOT NULL,
      details TEXT NOT NULL,
      phone TEXT NOT NULL,
      is_default INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      address_json TEXT NOT NULL,
      delivery_slot TEXT NOT NULL,
      payment_method TEXT NOT NULL,
      promo_code TEXT DEFAULT '',
      subtotal INTEGER NOT NULL,
      delivery_fee INTEGER NOT NULL,
      discount INTEGER NOT NULL DEFAULT 0,
      total INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'confirmed' CHECK(status IN ('confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled')),
      rider_name TEXT DEFAULT 'রহিম উদ্দিন (Rahim Uddin)',
      rider_phone TEXT DEFAULT '+880 1712-345678',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL,
      product_name_bn TEXT NOT NULL,
      product_name_en TEXT NOT NULL,
      category TEXT NOT NULL,
      variant_id INTEGER NOT NULL,
      variant_key TEXT NOT NULL,
      variant_label_bn TEXT NOT NULL,
      variant_label_en TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      unit_price INTEGER NOT NULL,
      addons_json TEXT NOT NULL DEFAULT '[]',
      line_total INTEGER NOT NULL
    );
  `);

  const count = db.prepare('SELECT COUNT(*) AS c FROM products').get().c;
  if (count === 0) {
    seedDatabase();
  }
}

function seedDatabase() {
  const insertProduct = db.prepare(`
    INSERT INTO products (slug, category, name_bn, name_en, description_bn, description_en, image_url, badge_bn, badge_en, is_popular, is_combo, prep_time_bn, prep_time_en)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insertVariant = db.prepare(`
    INSERT INTO product_variants (product_id, variant_key, label_bn, label_en, serving_info_bn, serving_info_en, price, stock_qty)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // 1. Classic Khejur Gur Bhapa (Ready-to-Eat)
  const p1 = insertProduct.run(
    'classic-khejur-gur-bhapa',
    'ready-to-eat',
    'ক্লাসিক খেজুর গুড় ভাপা',
    'Classic Khejur Gur Bhapa',
    'খাঁটি যশোরের নলেন গুড় ও টাটকা নারকেল কোরা দিয়ে ভাপে তৈরি ধোঁয়া ওঠা গরম ভাপা পিঠা।',
    'Steaming hot rice-flour bhapa pitha layered with pure Jessore date palm jaggery and fresh grated coconut.',
    '/images/classic-bhapa.jpg',
    'সবচেয়ে জনপ্রিয়',
    'Best Seller',
    1,
    0,
    '৩০–৪০ মিনিট',
    '30–40 mins'
  ).lastInsertRowid;

  insertVariant.run(p1, '2pcs', '২ পিস', '2 Pcs', '১ জনের নাস্তার জন্য', 'Ideal for 1 person', 80, 99);
  insertVariant.run(p1, '4pcs', '৪ পিস', '4 Pcs', '২ জনের জন্য উপযুক্ত', 'Great for 2 people', 150, 99);
  insertVariant.run(p1, '6pcs', '৬ পিস', '6 Pcs', '৩–৪ জনের জন্য', 'Serves 3–4 people', 215, 99);
  insertVariant.run(p1, 'family-box', 'ফ্যামিলি বক্স (১০ পিস)', 'Family Box (10 Pcs)', 'পুরো পরিবারের জন্য', 'Full family winter treat', 340, 99);

  // 2. Shahi Kheer & Nut Bhapa (Ready-to-Eat)
  const p2 = insertProduct.run(
    'shahi-kheer-nut-bhapa',
    'ready-to-eat',
    'শাহী ক্ষীর ও বাদাম ভাপা',
    'Shahi Kheer & Nut Bhapa',
    'ঘন দুধের ক্ষীর, কাজু-পেস্তা বাদাম ও খেজুরের গুড়ে ভরপুর রাজকীয় স্বাদের গরম ভাপা পিঠা।',
    'Rich condensed milk kheer, roasted pistachios & almonds layered inside soft steamed rice cake with date jaggery.',
    '/images/shahi-kheer-bhapa.jpg',
    'স্পেশাল',
    'Chef Special',
    1,
    0,
    '৩০–৪৫ মিনিট',
    '30–45 mins'
  ).lastInsertRowid;

  insertVariant.run(p2, '2pcs', '২ পিস', '2 Pcs', '১ জনের জন্য', 'Serves 1', 120, 99);
  insertVariant.run(p2, '4pcs', '৪ পিস', '4 Pcs', '২ জনের জন্য', 'Serves 2', 230, 99);
  insertVariant.run(p2, '6pcs', '৬ পিস', '6 Pcs', '৩–৪ জনের জন্য', 'Serves 3–4', 330, 99);
  insertVariant.run(p2, 'family-box', 'ফ্যামিলি বক্স (১০ পিস)', 'Family Box (10 Pcs)', 'উৎসব ও অতিথি আপ্যায়ন', 'Family & guests', 520, 99);

  // 3. Double Coconut Bhapa (Ready-to-Eat)
  const p3 = insertProduct.run(
    'double-coconut-bhapa',
    'ready-to-eat',
    'ডাবল নারকেল ভাপা',
    'Double Coconut Bhapa',
    'ভেতরে ও ওপরে দ্বিগুণ তাজা নারকেল কোরা এবং গলানো পাটালি গুড়ের দারুণ সমন্বয়।',
    'Extra generous layers of freshly grated coconut inside and on top with melted patali jaggery.',
    '/images/double-coconut-bhapa.jpg',
    'নতুন স্বাদ',
    'Fresh Pick',
    1,
    0,
    '৩০–৪০ মিনিট',
    '30–40 mins'
  ).lastInsertRowid;

  insertVariant.run(p3, '2pcs', '২ পিস', '2 Pcs', '১ জনের জন্য', 'Serves 1', 95, 99);
  insertVariant.run(p3, '4pcs', '৪ পিস', '4 Pcs', '২ জনের জন্য', 'Serves 2', 180, 99);
  insertVariant.run(p3, '6pcs', '৬ পিস', '6 Pcs', '৩–৪ জনের জন্য', 'Serves 3–4', 260, 99);
  insertVariant.run(p3, 'family-box', 'ফ্যামিলি বক্স (১০ পিস)', 'Family Box (10 Pcs)', 'পরিবার বা অফিসের জন্য', 'Family or office', 410, 99);

  // 4. Winter Combo Box (Ready-to-Eat Combo)
  const p4 = insertProduct.run(
    'winter-combo-box',
    'ready-to-eat',
    'শীতের কম্বো বক্স (গুড় ও ক্ষীর)',
    'Winter Combo Box (Gur & Kheer)',
    'ক্লাসিক খেজুর গুড় ও শাহী ক্ষীর ভাপার মিশ্র বক্স — সাথে ফ্রি অতিরিক্ত গুড় ডিপ!',
    'Assorted hot box of Classic Khejur Gur & Shahi Kheer Bhapa — includes complimentary extra gur dip!',
    '/images/double-coconut-bhapa.jpg',
    'কম্বো অফার',
    'Combo Deal',
    0,
    1,
    '৩৫–৪৫ মিনিট',
    '35–45 mins'
  ).lastInsertRowid;

  insertVariant.run(p4, '4pcs', '৪ পিস কম্বো', '4 Pcs Combo', '২ ক্লাসিক + ২ ক্ষীর', '2 Classic + 2 Kheer', 195, 99);
  insertVariant.run(p4, '6pcs', '৬ পিস কম্বো', '6 Pcs Combo', '৩ ক্লাসিক + ৩ ক্ষীর', '3 Classic + 3 Kheer', 285, 99);
  insertVariant.run(p4, 'family-box', 'ফ্যামিলি বক্স (১০ পিস)', 'Family Box (10 Pcs)', '৫ ক্লাসিক + ৫ ক্ষীর', '5 Classic + 5 Kheer', 450, 99);

  // 5. Traditional Khejur Gur DIY Kit (Ready-to-Cook)
  const p5 = insertProduct.run(
    'traditional-gur-diy-kit',
    'ready-to-cook',
    'ঐতিহ্যবাহী খেজুর গুড় ডিআইওয়াই কিট',
    'Traditional Khejur Gur DIY Kit',
    'প্রি-মিক্সড আতপ চালের গুঁড়া, খাঁটি খেজুরের গুড়, তাজা নারকেল কোরা ও মসলিন ভাপা কাপড়সহ সম্পূর্ণ প্যাক।',
    'Complete DIY kit with pre-mixed rice flour, pure date jaggery, fresh grated coconut, and steaming muslin cloth.',
    '/images/diy-kit-box.jpg',
    'হোম মেড',
    'DIY Kit',
    1,
    0,
    'তৈরি সময়: ১০ মিনিট',
    'Prep: 10 mins'
  ).lastInsertRowid;

  insertVariant.run(p5, 'mini', 'ছোট প্যাক (Mini)', 'Mini / Solo Pack', '৪–৫টি পিঠা তৈরি হয়', 'Makes 4–5 pithas', 160, 28);
  insertVariant.run(p5, 'family', 'ফ্যামিলি প্যাক (Family)', 'Family Pack', '১০–১২টি পিঠা তৈরি হয়', 'Makes 10–12 pithas', 340, 18);
  insertVariant.run(p5, 'party', 'উৎসব প্যাক (Utshob)', 'Utshob / Party Pack', '২০–২৫টি পিঠা তৈরি হয়', 'Makes 20–25 pithas', 640, 10);

  // 6. Shahi Kheer & Nolen Gur DIY Kit (Ready-to-Cook)
  const p6 = insertProduct.run(
    'shahi-kheer-diy-kit',
    'ready-to-cook',
    'শাহী ক্ষীর ও নলেন গুড় ডিআইওয়াই কিট',
    'Shahi Kheer & Nolen Gur DIY Kit',
    'সুগন্ধি চালের গুঁড়া, নলেন গুড়, শাহী ক্ষীর মিক্স, পেস্তা-বাদাম, নারকেল ও মসলিন কাপড়সহ প্রিমিয়াম প্যাক।',
    'Premium DIY kit with aromatic rice flour, nolen gur, kheer mix, roasted nuts, coconut, and muslin cloth.',
    '/images/diy-kit-box.jpg',
    'প্রিমিয়াম কিট',
    'Premium Kit',
    1,
    1,
    'তৈরি সময়: ১২ মিনিট',
    'Prep: 12 mins'
  ).lastInsertRowid;

  insertVariant.run(p6, 'mini', 'ছোট প্যাক (Mini)', 'Mini / Solo Pack', '৪–৫টি পিঠা তৈরি হয়', 'Makes 4–5 pithas', 220, 22);
  insertVariant.run(p6, 'family', 'ফ্যামিলি প্যাক (Family)', 'Family Pack', '১০–১২টি পিঠা তৈরি হয়', 'Makes 10–12 pithas', 460, 14);
  insertVariant.run(p6, 'party', 'উৎসব প্যাক (Utshob)', 'Utshob / Party Pack', '২০–২৫টি পিঠা তৈরি হয়', 'Makes 20–25 pithas', 850, 7);

  // 7. Double Coconut & Patali DIY Kit (Ready-to-Cook)
  const p7 = insertProduct.run(
    'double-coconut-diy-kit',
    'ready-to-cook',
    'ডাবল নারকেল ও পাটালি ডিআইওয়াই কিট',
    'Double Coconut & Patali DIY Kit',
    'দ্বিগুণ তাজা নারকেল কোরা, ভাঙা পাটালি গুড়, মিক্সড চালের গুঁড়া ও ভাপা মসলিন কাপড়।',
    'Pre-mixed rice flour, crushed patali jaggery, double fresh grated coconut, and steaming muslin cloth.',
    '/images/diy-kit-box.jpg',
    'জনপ্রিয় প্যাক',
    'Popular Kit',
    0,
    0,
    'তৈরি সময়: ১০ মিনিট',
    'Prep: 10 mins'
  ).lastInsertRowid;

  insertVariant.run(p7, 'mini', 'ছোট প্যাক (Mini)', 'Mini / Solo Pack', '৪–৫টি পিঠা তৈরি হয়', 'Makes 4–5 pithas', 185, 25);
  insertVariant.run(p7, 'family', 'ফ্যামিলি প্যাক (Family)', 'Family Pack', '১০–১২টি পিঠা তৈরি হয়', 'Makes 10–12 pithas', 390, 15);
  insertVariant.run(p7, 'party', 'উৎসব প্যাক (Utshob)', 'Utshob / Party Pack', '২০–২৫টি পিঠা তৈরি হয়', 'Makes 20–25 pithas', 720, 8);

  // Add-ons
  const insertAddon = db.prepare(`INSERT INTO addons (category_scope, name_bn, name_en, price) VALUES (?, ?, ?, ?)`);
  insertAddon.run('ready-to-eat', 'অতিরিক্ত খেজুরের গুড়', 'Extra Khejur Gur', 30);
  insertAddon.run('ready-to-eat', 'অতিরিক্ত নারকেল কোরা', 'Extra Grated Coconut', 25);
  insertAddon.run('ready-to-eat', 'দুধ / মালাই ডিপ', 'Milk / Malai Dip', 45);

  insertAddon.run('ready-to-cook', 'মিনি স্টিমার পট / ভাপা মেকার', 'Mini Steamer Pot / Bhapa Maker', 280);
  insertAddon.run('ready-to-cook', 'অতিরিক্ত খাঁটি পাটালি গুড় (২৫০ গ্রাম)', 'Extra Pure Patali Gur (250g)', 110);
  insertAddon.run('ready-to-cook', 'অতিরিক্ত মসলিন ভাপা কাপড়', 'Extra Steaming Muslin Cloth', 40);

  // Promo codes
  const insertPromo = db.prepare(`INSERT INTO promo_codes (code, discount_type, discount_value, min_order, label_bn, label_en) VALUES (?, ?, ?, ?, ?, ?)`);
  insertPromo.run('SHIT20', 'percent', 20, 200, 'শীতের স্পেশাল ২০% ছাড়', 'Winter Special 20% Off');
  insertPromo.run('VAPAO50', 'fixed', 50, 150, '৫০ টাকা ছাড়', '৳50 Flat Discount');
  insertPromo.run('GUR100', 'fixed', 100, 500, '১০০ টাকা ছাড় (সর্বনিম্ন ৳৫০০)', '৳100 Off (Min ৳500)');

  // Addresses
  const insertAddr = db.prepare(`INSERT INTO addresses (label_bn, label_en, area, details, phone, is_default) VALUES (?, ?, ?, ?, ?, ?)`);
  insertAddr.run('বাসা', 'Home', 'Dhanmondi 27, Dhaka', 'House 18, Road 27, Flat 4B, Dhanmondi', '+880 1711-223344', 1);
  insertAddr.run('অফিস', 'Office', 'Banani, Dhaka', 'Level 6, Kemal Ataturk Ave, Banani', '+880 1711-223344', 0);

  // Seed 2 realistic orders
  const insertOrder = db.prepare(`
    INSERT INTO orders (order_number, customer_name, customer_phone, address_json, delivery_slot, payment_method, promo_code, subtotal, delivery_fee, discount, total, status, rider_name, rider_phone, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insertOrderItem = db.prepare(`
    INSERT INTO order_items (order_id, product_id, product_name_bn, product_name_en, category, variant_id, variant_key, variant_label_bn, variant_label_en, quantity, unit_price, addons_json, line_total)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const o1 = insertOrder.run(
    'VP-2026-1042',
    'পলাশ আহমেদ (Polas Ahmed)',
    '+880 1711-223344',
    JSON.stringify({ label_bn: 'বাসা', label_en: 'Home', area: 'Dhanmondi 27, Dhaka', details: 'House 18, Road 27, Flat 4B' }),
    'instant',
    'bkash',
    'VAPAO50',
    490,
    40,
    50,
    480,
    'preparing',
    'রহিম উদ্দিন (Rahim Uddin)',
    '+880 1712-345678',
    new Date(Date.now() - 12 * 60000).toISOString()
  ).lastInsertRowid;

  insertOrderItem.run(o1, p1, 'ক্লাসিক খেজুর গুড় ভাপা', 'Classic Khejur Gur Bhapa', 'ready-to-eat', 2, '4pcs', '৪ পিস', '4 Pcs', 1, 150, JSON.stringify([{ name_bn: 'অতিরিক্ত খেজুরের গুড়', name_en: 'Extra Khejur Gur', price: 30 }]), 180);
  insertOrderItem.run(o1, p5, 'ঐতিহ্যবাহী খেজুর গুড় ডিআইওয়াই কিট', 'Traditional Khejur Gur DIY Kit', 'ready-to-cook', 17, 'family', 'ফ্যামিলি প্যাক (Family)', 'Family Pack', 1, 340, '[]', 340);

  const o2 = insertOrder.run(
    'VP-2026-1018',
    'পলাশ আহমেদ (Polas Ahmed)',
    '+880 1711-223344',
    JSON.stringify({ label_bn: 'অফিস', label_en: 'Office', area: 'Banani, Dhaka', details: 'Level 6, Kemal Ataturk Ave' }),
    'evening',
    'cod',
    '',
    230,
    40,
    0,
    270,
    'delivered',
    'করিম মিয়া (Karim Mia)',
    '+880 1819-987654',
    new Date(Date.now() - 48 * 3600000).toISOString()
  ).lastInsertRowid;

  insertOrderItem.run(o2, p2, 'শাহী ক্ষীর ও বাদাম ভাপা', 'Shahi Kheer & Nut Bhapa', 'ready-to-eat', 6, '4pcs', '৪ পিস', '4 Pcs', 1, 230, '[]', 230);
}
