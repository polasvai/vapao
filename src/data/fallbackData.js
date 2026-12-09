const STORAGE_KEY = 'vapao_v0_fallback_v1';

const SEED_ADDONS = [
  { id: 1, category_scope: 'ready-to-eat', name_bn: 'অতিরিক্ত খেজুরের গুড়', name_en: 'Extra Khejur Gur', price: 30 },
  { id: 2, category_scope: 'ready-to-eat', name_bn: 'অতিরিক্ত নারকেল কোরা', name_en: 'Extra Grated Coconut', price: 25 },
  { id: 3, category_scope: 'ready-to-eat', name_bn: 'দুধ / মালাই ডিপ', name_en: 'Milk / Malai Dip', price: 45 },
  { id: 4, category_scope: 'ready-to-cook', name_bn: 'মিনি স্টিমার পট / ভাপা মেকার', name_en: 'Mini Steamer Pot / Bhapa Maker', price: 280 },
  { id: 5, category_scope: 'ready-to-cook', name_bn: 'অতিরিক্ত খাঁটি পাটালি গুড় (২৫০ গ্রাম)', name_en: 'Extra Pure Patali Gur (250g)', price: 110 },
  { id: 6, category_scope: 'ready-to-cook', name_bn: 'অতিরিক্ত মসলিন ভাপা কাপড়', name_en: 'Extra Steaming Muslin Cloth', price: 40 },
];

const SEED_PRODUCTS = [
  {
    id: 1,
    slug: 'classic-khejur-gur-bhapa',
    category: 'ready-to-eat',
    name_bn: 'ক্লাসিক খেজুর গুড় ভাপা',
    name_en: 'Classic Khejur Gur Bhapa',
    description_bn: 'খাঁটি যশোরের নলেন গুড় ও টাটকা নারকেল কোরা দিয়ে ভাপে তৈরি ধোঁয়া ওঠা গরম ভাপা পিঠা।',
    description_en: 'Steaming hot rice-flour bhapa pitha layered with pure Jessore date palm jaggery and fresh grated coconut.',
    image_url: '/images/classic-bhapa.jpg',
    badge_bn: 'সবচেয়ে জনপ্রিয়',
    badge_en: 'Best Seller',
    is_popular: 1,
    is_combo: 0,
    prep_time_bn: '৩০–৪০ মিনিট',
    prep_time_en: '30–40 mins',
    variants: [
      { id: 1, product_id: 1, variant_key: '2pcs', label_bn: '২ পিস', label_en: '2 Pcs', serving_info_bn: '১ জনের নাস্তার জন্য', serving_info_en: 'Ideal for 1 person', price: 80, stock_qty: 99 },
      { id: 2, product_id: 1, variant_key: '4pcs', label_bn: '৪ পিস', label_en: '4 Pcs', serving_info_bn: '২ জনের জন্য উপযুক্ত', serving_info_en: 'Great for 2 people', price: 150, stock_qty: 99 },
      { id: 3, product_id: 1, variant_key: '6pcs', label_bn: '৬ পিস', label_en: '6 Pcs', serving_info_bn: '৩–৪ জনের জন্য', serving_info_en: 'Serves 3–4 people', price: 215, stock_qty: 99 },
      { id: 4, product_id: 1, variant_key: 'family-box', label_bn: 'ফ্যামিলি বক্স (১০ পিস)', label_en: 'Family Box (10 Pcs)', serving_info_bn: 'পুরো পরিবারের জন্য', serving_info_en: 'Full family winter treat', price: 340, stock_qty: 99 },
    ],
    addons: SEED_ADDONS.filter((a) => a.category_scope === 'ready-to-eat'),
  },
  {
    id: 2,
    slug: 'shahi-kheer-nut-bhapa',
    category: 'ready-to-eat',
    name_bn: 'শাহী ক্ষীর ও বাদাম ভাপা',
    name_en: 'Shahi Kheer & Nut Bhapa',
    description_bn: 'ঘন দুধের ক্ষীর, কাজু-পেস্তা বাদাম ও খেজুরের গুড়ে ভরপুর রাজকীয় স্বাদের গরম ভাপা পিঠা।',
    description_en: 'Rich condensed milk kheer, roasted pistachios & almonds layered inside soft steamed rice cake with date jaggery.',
    image_url: '/images/shahi-kheer-bhapa.jpg',
    badge_bn: 'স্পেশাল',
    badge_en: 'Chef Special',
    is_popular: 1,
    is_combo: 0,
    prep_time_bn: '৩০–৪৫ মিনিট',
    prep_time_en: '30–45 mins',
    variants: [
      { id: 5, product_id: 2, variant_key: '2pcs', label_bn: '২ পিস', label_en: '2 Pcs', serving_info_bn: '১ জনের জন্য', serving_info_en: 'Serves 1', price: 120, stock_qty: 99 },
      { id: 6, product_id: 2, variant_key: '4pcs', label_bn: '৪ পিস', label_en: '4 Pcs', serving_info_bn: '২ জনের জন্য', serving_info_en: 'Serves 2', price: 230, stock_qty: 99 },
      { id: 7, product_id: 2, variant_key: '6pcs', label_bn: '৬ পিস', label_en: '6 Pcs', serving_info_bn: '৩–৪ জনের জন্য', serving_info_en: 'Serves 3–4', price: 330, stock_qty: 99 },
      { id: 8, product_id: 2, variant_key: 'family-box', label_bn: 'ফ্যামিলি বক্স (১০ পিস)', label_en: 'Family Box (10 Pcs)', serving_info_bn: 'উৎসব ও অতিথি আপ্যায়ন', serving_info_en: 'Family & guests', price: 520, stock_qty: 99 },
    ],
    addons: SEED_ADDONS.filter((a) => a.category_scope === 'ready-to-eat'),
  },
  {
    id: 3,
    slug: 'double-coconut-bhapa',
    category: 'ready-to-eat',
    name_bn: 'ডাবল নারকেল ভাপা',
    name_en: 'Double Coconut Bhapa',
    description_bn: 'ভেতরে ও ওপরে দ্বিগুণ তাজা নারকেল কোরা এবং গলানো পাটালি গুড়ের দারুণ সমন্বয়।',
    description_en: 'Extra generous layers of freshly grated coconut inside and on top with melted patali jaggery.',
    image_url: '/images/double-coconut-bhapa.jpg',
    badge_bn: 'নতুন স্বাদ',
    badge_en: 'Fresh Pick',
    is_popular: 1,
    is_combo: 0,
    prep_time_bn: '৩০–৪০ মিনিট',
    prep_time_en: '30–40 mins',
    variants: [
      { id: 9, product_id: 3, variant_key: '2pcs', label_bn: '২ পিস', label_en: '2 Pcs', serving_info_bn: '১ জনের জন্য', serving_info_en: 'Serves 1', price: 95, stock_qty: 99 },
      { id: 10, product_id: 3, variant_key: '4pcs', label_bn: '৪ পিস', label_en: '4 Pcs', serving_info_bn: '২ জনের জন্য', serving_info_en: 'Serves 2', price: 180, stock_qty: 99 },
      { id: 11, product_id: 3, variant_key: '6pcs', label_bn: '৬ পিস', label_en: '6 Pcs', serving_info_bn: '৩–৪ জনের জন্য', serving_info_en: 'Serves 3–4', price: 260, stock_qty: 99 },
      { id: 12, product_id: 3, variant_key: 'family-box', label_bn: 'ফ্যামিলি বক্স (১০ পিস)', label_en: 'Family Box (10 Pcs)', serving_info_bn: 'পরিবার বা অফিসের জন্য', serving_info_en: 'Family or office', price: 410, stock_qty: 99 },
    ],
    addons: SEED_ADDONS.filter((a) => a.category_scope === 'ready-to-eat'),
  },
  {
    id: 4,
    slug: 'winter-combo-box',
    category: 'ready-to-eat',
    name_bn: 'শীতের কম্বো বক্স (গুড় ও ক্ষীর)',
    name_en: 'Winter Combo Box (Gur & Kheer)',
    description_bn: 'ক্লাসিক খেজুর গুড় ও শাহী ক্ষীর ভাপার মিশ্র বক্স — সাথে ফ্রি অতিরিক্ত গুড় ডিপ!',
    description_en: 'Assorted hot box of Classic Khejur Gur & Shahi Kheer Bhapa — includes complimentary extra gur dip!',
    image_url: '/images/double-coconut-bhapa.jpg',
    badge_bn: 'কম্বো অফার',
    badge_en: 'Combo Deal',
    is_popular: 0,
    is_combo: 1,
    prep_time_bn: '৩৫–৪৫ মিনিট',
    prep_time_en: '35–45 mins',
    variants: [
      { id: 13, product_id: 4, variant_key: '4pcs', label_bn: '৪ পিস কম্বো', label_en: '4 Pcs Combo', serving_info_bn: '২ ক্লাসিক + ২ ক্ষীর', serving_info_en: '2 Classic + 2 Kheer', price: 195, stock_qty: 99 },
      { id: 14, product_id: 4, variant_key: '6pcs', label_bn: '৬ পিস কম্বো', label_en: '6 Pcs Combo', serving_info_bn: '৩ ক্লাসিক + ৩ ক্ষীর', serving_info_en: '3 Classic + 3 Kheer', price: 285, stock_qty: 99 },
      { id: 15, product_id: 4, variant_key: 'family-box', label_bn: 'ফ্যামিলি বক্স (১০ পিস)', label_en: 'Family Box (10 Pcs)', serving_info_bn: '৫ ক্লাসিক + ৫ ক্ষীর', serving_info_en: '5 Classic + 5 Kheer', price: 450, stock_qty: 99 },
    ],
    addons: SEED_ADDONS.filter((a) => a.category_scope === 'ready-to-eat'),
  },
  {
    id: 5,
    slug: 'traditional-gur-diy-kit',
    category: 'ready-to-cook',
    name_bn: 'ঐতিহ্যবাহী খেজুর গুড় ডিআইওয়াই কিট',
    name_en: 'Traditional Khejur Gur DIY Kit',
    description_bn: 'প্রি-মিক্সড আতপ চালের গুঁড়া, খাঁটি খেজুরের গুড়, তাজা নারকেল কোরা ও মসলিন ভাপা কাপড়সহ সম্পূর্ণ প্যাক।',
    description_en: 'Complete DIY kit with pre-mixed rice flour, pure date jaggery, fresh grated coconut, and steaming muslin cloth.',
    image_url: '/images/diy-kit-box.jpg',
    badge_bn: 'হোম মেড',
    badge_en: 'DIY Kit',
    is_popular: 1,
    is_combo: 0,
    prep_time_bn: 'তৈরি সময়: ১০ মিনিট',
    prep_time_en: 'Prep: 10 mins',
    variants: [
      { id: 16, product_id: 5, variant_key: 'mini', label_bn: 'ছোট প্যাক (Mini)', label_en: 'Mini / Solo Pack', serving_info_bn: '৪–৫টি পিঠা তৈরি হয়', serving_info_en: 'Makes 4–5 pithas', price: 160, stock_qty: 28 },
      { id: 17, product_id: 5, variant_key: 'family', label_bn: 'ফ্যামিলি প্যাক (Family)', label_en: 'Family Pack', serving_info_bn: '১০–১২টি পিঠা তৈরি হয়', serving_info_en: 'Makes 10–12 pithas', price: 340, stock_qty: 18 },
      { id: 18, product_id: 5, variant_key: 'party', label_bn: 'উৎসব প্যাক (Utshob)', label_en: 'Utshob / Party Pack', serving_info_bn: '২০–২৫টি পিঠা তৈরি হয়', serving_info_en: 'Makes 20–25 pithas', price: 640, stock_qty: 10 },
    ],
    addons: SEED_ADDONS.filter((a) => a.category_scope === 'ready-to-cook'),
  },
  {
    id: 6,
    slug: 'shahi-kheer-diy-kit',
    category: 'ready-to-cook',
    name_bn: 'শাহী ক্ষীর ও নলেন গুড় ডিআইওয়াই কিট',
    name_en: 'Shahi Kheer & Nolen Gur DIY Kit',
    description_bn: 'সুগন্ধি চালের গুঁড়া, নলেন গুড়, শাহী ক্ষীর মিক্স, পেস্তা-বাদাম, নারকেল ও মসলিন কাপড়সহ প্রিমিয়াম প্যাক।',
    description_en: 'Premium DIY kit with aromatic rice flour, nolen gur, kheer mix, roasted nuts, coconut, and muslin cloth.',
    image_url: '/images/diy-kit-box.jpg',
    badge_bn: 'প্রিমিয়াম কিট',
    badge_en: 'Premium Kit',
    is_popular: 1,
    is_combo: 1,
    prep_time_bn: 'তৈরি সময়: ১২ মিনিট',
    prep_time_en: 'Prep: 12 mins',
    variants: [
      { id: 19, product_id: 6, variant_key: 'mini', label_bn: 'ছোট প্যাক (Mini)', label_en: 'Mini / Solo Pack', serving_info_bn: '৪–৫টি পিঠা তৈরি হয়', serving_info_en: 'Makes 4–5 pithas', price: 220, stock_qty: 22 },
      { id: 20, product_id: 6, variant_key: 'family', label_bn: 'ফ্যামিলি প্যাক (Family)', label_en: 'Family Pack', serving_info_bn: '১০–১২টি পিঠা তৈরি হয়', serving_info_en: 'Makes 10–12 pithas', price: 460, stock_qty: 14 },
      { id: 21, product_id: 6, variant_key: 'party', label_bn: 'উৎসব প্যাক (Utshob)', label_en: 'Utshob / Party Pack', serving_info_bn: '২০–২৫টি পিঠা তৈরি হয়', serving_info_en: 'Makes 20–25 pithas', price: 850, stock_qty: 7 },
    ],
    addons: SEED_ADDONS.filter((a) => a.category_scope === 'ready-to-cook'),
  },
  {
    id: 7,
    slug: 'double-coconut-diy-kit',
    category: 'ready-to-cook',
    name_bn: 'ডাবল নারকেল ও পাটালি ডিআইওয়াই কিট',
    name_en: 'Double Coconut & Patali DIY Kit',
    description_bn: 'দ্বিগুণ তাজা নারকেল কোরা, ভাঙা পাটালি গুড়, মিক্সড চালের গুঁড়া ও ভাপা মসলিন কাপড়।',
    description_en: 'Pre-mixed rice flour, crushed patali jaggery, double fresh grated coconut, and steaming muslin cloth.',
    image_url: '/images/diy-kit-box.jpg',
    badge_bn: 'জনপ্রিয় প্যাক',
    badge_en: 'Popular Kit',
    is_popular: 0,
    is_combo: 0,
    prep_time_bn: 'তৈরি সময়: ১০ মিনিট',
    prep_time_en: 'Prep: 10 mins',
    variants: [
      { id: 22, product_id: 7, variant_key: 'mini', label_bn: 'ছোট প্যাক (Mini)', label_en: 'Mini / Solo Pack', serving_info_bn: '৪–৫টি পিঠা তৈরি হয়', serving_info_en: 'Makes 4–5 pithas', price: 185, stock_qty: 25 },
      { id: 23, product_id: 7, variant_key: 'family', label_bn: 'ফ্যামিলি প্যাক (Family)', label_en: 'Family Pack', serving_info_bn: '১০–১২টি পিঠা তৈরি হয়', serving_info_en: 'Makes 10–12 pithas', price: 390, stock_qty: 15 },
      { id: 24, product_id: 7, variant_key: 'party', label_bn: 'উৎসব প্যাক (Utshob)', label_en: 'Utshob / Party Pack', serving_info_bn: '২০–২৫টি পিঠা তৈরি হয়', serving_info_en: 'Makes 20–25 pithas', price: 720, stock_qty: 8 },
    ],
    addons: SEED_ADDONS.filter((a) => a.category_scope === 'ready-to-cook'),
  },
];

const SEED_PROMOS = {
  SHIT20: { code: 'SHIT20', discount_type: 'percent', discount_value: 20, min_order: 200 },
  VAPAO50: { code: 'VAPAO50', discount_type: 'fixed', discount_value: 50, min_order: 150 },
  GUR100: { code: 'GUR100', discount_type: 'fixed', discount_value: 100, min_order: 500 },
};

const SEED_ADDRESSES = [
  { id: 1, label_bn: 'বাসা', label_en: 'Home', area: 'Dhanmondi 27, Dhaka', details: 'House 18, Road 27, Flat 4B, Dhanmondi', phone: '+880 1711-223344', is_default: 1 },
  { id: 2, label_bn: 'অফিস', label_en: 'Office', area: 'Banani, Dhaka', details: 'Level 6, Kemal Ataturk Ave, Banani', phone: '+880 1711-223344', is_default: 0 },
];

const SEED_ORDERS = [
  {
    id: 2,
    order_number: 'VP-2026-1042',
    customer_name: 'পলাশ আহমেদ (Polas Ahmed)',
    customer_phone: '+880 1711-223344',
    address: { label_bn: 'বাসা', label_en: 'Home', area: 'Dhanmondi 27, Dhaka', details: 'House 18, Road 27, Flat 4B' },
    delivery_slot: 'instant',
    payment_method: 'bkash',
    promo_code: 'VAPAO50',
    subtotal: 490,
    delivery_fee: 40,
    discount: 50,
    total: 480,
    status: 'preparing',
    rider_name: 'রহিম উদ্দিন (Rahim Uddin)',
    rider_phone: '+880 1712-345678',
    created_at: new Date(Date.now() - 12 * 60000).toISOString(),
    items: [
      { id: 1, product_id: 1, product_name_bn: 'ক্লাসিক খেজুর গুড় ভাপা', product_name_en: 'Classic Khejur Gur Bhapa', variant_id: 2, variant_label_bn: '৪ পিস', variant_label_en: '4 Pcs', quantity: 1, addons: [{ id: 1, name_bn: 'অতিরিক্ত খেজুরের গুড়', name_en: 'Extra Khejur Gur', price: 30 }], line_total: 180 },
      { id: 2, product_id: 5, product_name_bn: 'ঐতিহ্যবাহী খেজুর গুড় ডিআইওয়াই কিট', product_name_en: 'Traditional Khejur Gur DIY Kit', variant_id: 17, variant_label_bn: 'ফ্যামিলি প্যাক (Family)', variant_label_en: 'Family Pack', quantity: 1, addons: [], line_total: 340 },
    ],
  },
  {
    id: 1,
    order_number: 'VP-2026-1018',
    customer_name: 'পলাশ আহমেদ (Polas Ahmed)',
    customer_phone: '+880 1711-223344',
    address: { label_bn: 'অফিস', label_en: 'Office', area: 'Banani, Dhaka', details: 'Level 6, Kemal Ataturk Ave' },
    delivery_slot: 'evening',
    payment_method: 'cod',
    promo_code: '',
    subtotal: 230,
    delivery_fee: 40,
    discount: 0,
    total: 270,
    status: 'delivered',
    rider_name: 'করিম মিয়া (Karim Mia)',
    rider_phone: '+880 1819-987654',
    created_at: new Date(Date.now() - 48 * 3600000).toISOString(),
    items: [
      { id: 3, product_id: 2, product_name_bn: 'শাহী ক্ষীর ও বাদাম ভাপা', product_name_en: 'Shahi Kheer & Nut Bhapa', variant_id: 6, variant_label_bn: '৪ পিস', variant_label_en: '4 Pcs', quantity: 1, addons: [], line_total: 230 },
    ],
  },
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  const initial = {
    products: SEED_PRODUCTS,
    addons: SEED_ADDONS,
    addresses: SEED_ADDRESSES,
    orders: SEED_ORDERS,
  };
  saveState(initial);
  return initial;
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export const fallbackApi = {
  adminLogin(email, password) {
    if (String(email || '').trim().toLowerCase() !== 'admin@vapao.vercel.app' || password !== 'Admin@123') {
      throw new Error('Invalid User ID or Password');
    }
    return { token: 'v0-fallback-admin-token', user: { email: 'admin@vapao.vercel.app' } };
  },
  getProducts() {
    const s = loadState();
    return { products: s.products, addons: s.addons };
  },
  validatePromo(code, subtotal) {
    const promo = SEED_PROMOS[String(code || '').trim().toUpperCase()];
    if (!promo) throw new Error('Invalid promo code');
    if (subtotal < promo.min_order) throw new Error(`Minimum order of ৳${promo.min_order} required`);
    const discount =
      promo.discount_type === 'percent'
        ? Math.round((subtotal * promo.discount_value) / 100)
        : promo.discount_value;
    return { valid: true, promo, discount };
  },
  getAddresses() {
    return { addresses: loadState().addresses };
  },
  createAddress(payload) {
    const s = loadState();
    const created = { id: Date.now(), ...payload, is_default: payload.is_default ? 1 : 0 };
    s.addresses = [created, ...s.addresses.map((a) => ({ ...a, is_default: payload.is_default ? 0 : a.is_default }))];
    saveState(s);
    return { address: created };
  },
  getOrders() {
    return { orders: loadState().orders };
  },
  createOrder(payload) {
    const s = loadState();
    let subtotal = 0;
    const items = [];
    for (const item of payload.items) {
      const product = s.products.find((p) => p.id === item.product_id);
      const variant = product?.variants.find((v) => v.id === item.variant_id);
      if (!product || !variant) throw new Error('Invalid product or variant');
      const addons = (item.addon_ids || []).map((id) => s.addons.find((a) => a.id === id)).filter(Boolean);
      const lineTotal = (variant.price + addons.reduce((acc, a) => acc + a.price, 0)) * item.quantity;
      subtotal += lineTotal;
      if (product.category === 'ready-to-cook') {
        variant.stock_qty = Math.max(0, variant.stock_qty - item.quantity);
      }
      items.push({
        id: Date.now() + Math.random(),
        product_id: product.id,
        product_name_bn: product.name_bn,
        product_name_en: product.name_en,
        variant_id: variant.id,
        variant_label_bn: variant.label_bn,
        variant_label_en: variant.label_en,
        quantity: item.quantity,
        addons,
        line_total: lineTotal,
      });
    }
    let discount = 0;
    const promo = SEED_PROMOS[String(payload.promo_code || '').trim().toUpperCase()];
    if (promo && subtotal >= promo.min_order) {
      discount = promo.discount_type === 'percent' ? Math.round((subtotal * promo.discount_value) / 100) : promo.discount_value;
    }
    const delivery_fee = subtotal >= 600 ? 0 : payload.delivery_slot === 'instant' ? 40 : 30;
    const order = {
      id: Date.now(),
      order_number: `VP-2026-${Math.floor(1050 + Math.random() * 8900)}`,
      customer_name: payload.customer_name,
      customer_phone: payload.customer_phone,
      address: payload.address,
      delivery_slot: payload.delivery_slot,
      payment_method: payload.payment_method,
      promo_code: payload.promo_code || '',
      subtotal,
      delivery_fee,
      discount,
      total: Math.max(0, subtotal - discount + delivery_fee),
      status: 'confirmed',
      rider_name: 'রহিম উদ্দিন (Rahim Uddin)',
      rider_phone: '+880 1712-345678',
      created_at: new Date().toISOString(),
      items,
    };
    s.orders = [order, ...s.orders];
    saveState(s);
    return { order };
  },
  updateOrderStatus(orderId, status) {
    const s = loadState();
    const ord = s.orders.find((o) => o.id === orderId);
    if (ord) ord.status = status;
    saveState(s);
    return { order: ord };
  },
  updateVariantStock(variantId, stock_qty) {
    const s = loadState();
    for (const p of s.products) {
      const v = p.variants.find((x) => x.id === variantId);
      if (v) v.stock_qty = stock_qty;
    }
    saveState(s);
    return { ok: true };
  },
};
