import React, { useCallback, useEffect, useState } from 'react';
import { api } from './api/client';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { CategoriesScreen } from './components/CategoriesScreen';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartScreen } from './components/CartScreen';
import { OrdersScreen } from './components/OrdersScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLogin } from './components/AdminLogin';
import { LocationPickerModal } from './components/LocationPickerModal';

export default function App() {
  const [lang, setLang] = useState('bn');
  const [activeTab, setActiveTab] = useState('home');
  const [activeCategory, setActiveCategory] = useState('ready-to-eat');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAdminAuthed, setIsAdminAuthed] = useState(false);

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [locationOpen, setLocationOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAllData = useCallback(async () => {
    try {
      const [prodRes, ordRes, addrRes] = await Promise.all([
        api.getProducts(),
        api.getOrders(),
        api.getAddresses(),
      ]);
      setProducts(prodRes.products || []);
      setOrders(ordRes.orders || []);
      const addrs = addrRes.addresses || [];
      setAddresses(addrs);
      setSelectedAddress((prev) => prev || addrs.find((a) => a.is_default) || addrs[0] || null);
    } catch (err) {
      console.error('Failed to load Vapao data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
    api.adminVerify().then((res) => setIsAdminAuthed(Boolean(res?.authenticated)));
  }, [loadAllData]);

  const handleAddToCart = ({ product, variant, addons, quantity, unitPrice }) => {
    const addonIds = addons.map((a) => a.id).sort((a, b) => a - b);
    const cartKey = `${product.id}-${variant.id}-${addonIds.join(',')}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          product,
          variant,
          addons,
          quantity,
          unitPrice,
        },
      ];
    });
  };

  const handleUpdateCartQty = (cartKey, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((i) => i.cartKey !== cartKey));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.cartKey === cartKey ? { ...i, quantity: nextQty } : i))
    );
  };

  const handleRemoveCartItem = (cartKey) => {
    setCart((prev) => prev.filter((i) => i.cartKey !== cartKey));
  };

  const handleQuickReorder = (order) => {
    const newItems = [];
    for (const item of order.items || []) {
      const product = products.find((p) => p.id === item.product_id);
      if (!product) continue;
      const variant = product.variants.find((v) => v.id === item.variant_id) || product.variants[0];
      if (!variant) continue;
      const addons = (item.addons || [])
        .map((oa) => (product.addons || []).find((a) => a.id === oa.id))
        .filter(Boolean);
      const addonsSum = addons.reduce((s, a) => s + a.price, 0);
      newItems.push({
        cartKey: `${product.id}-${variant.id}-${addons.map((a) => a.id).join(',')}`,
        product,
        variant,
        addons,
        quantity: item.quantity,
        unitPrice: variant.price + addonsSum,
      });
    }
    if (newItems.length > 0) {
      setCart(newItems);
      setActiveTab('cart');
    }
  };

  const handleOrderCreated = async () => {
    await loadAllData();
    setActiveTab('orders');
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartSubtotal = cart.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const activeOrderCount = orders.filter((o) =>
    ['confirmed', 'preparing', 'out_for_delivery'].includes(o.status)
  ).length;

  return (
    <div className="min-h-screen bg-brand-cream text-brand-dark flex flex-col">
      <TopBar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'bn' ? 'en' : 'bn'))}
        selectedAddress={selectedAddress}
        onOpenLocationPicker={() => setLocationOpen(true)}
        isAdminMode={isAdminMode}
        onToggleAdmin={() => setIsAdminMode((a) => !a)}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        activeOrderCount={activeOrderCount}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-5">
        {loading ? (
          <div className="py-24 text-center space-y-3">
            <img
              src="/logo.jpeg"
              alt="Vapao"
              className="w-16 h-16 mx-auto rounded-full animate-pulse border-2 border-brand-secondary"
            />
            <p className="text-sm font-bold text-brand-dark/70">
              {lang === 'bn' ? 'ভাপাও লোড হচ্ছে...' : 'Loading Vapao...'}
            </p>
          </div>
        ) : isAdminMode ? (
          isAdminAuthed ? (
            <AdminDashboard
              lang={lang}
              orders={orders}
              products={products}
              onRefreshData={loadAllData}
              onExitAdmin={() => setIsAdminMode(false)}
              onLogout={() => {
                api.adminLogout();
                setIsAdminAuthed(false);
              }}
            />
          ) : (
            <AdminLogin
              lang={lang}
              onSuccess={() => setIsAdminAuthed(true)}
              onCancel={() => setIsAdminMode(false)}
            />
          )
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeScreen
                lang={lang}
                products={products}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                onSelectProduct={setSelectedProduct}
                onNavigateCategories={() => setActiveTab('categories')}
                orders={orders}
                onQuickReorder={handleQuickReorder}
                cart={cart}
                onUpdateQty={handleUpdateCartQty}
                onRemoveItem={handleRemoveCartItem}
                onProceedToCheckout={() => setActiveTab('cart')}
              />
            )}
            {activeTab === 'categories' && (
              <CategoriesScreen
                lang={lang}
                products={products}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                onSelectProduct={setSelectedProduct}
                cart={cart}
                onUpdateQty={handleUpdateCartQty}
                onRemoveItem={handleRemoveCartItem}
                onProceedToCheckout={() => setActiveTab('cart')}
              />
            )}
            {activeTab === 'cart' && (
              <CartScreen
                lang={lang}
                cart={cart}
                onUpdateQty={handleUpdateCartQty}
                onRemoveItem={handleRemoveCartItem}
                onClearCart={() => setCart([])}
                onBrowseMenu={() => setActiveTab('categories')}
                selectedAddress={selectedAddress}
                onOrderCreated={handleOrderCreated}
              />
            )}
            {activeTab === 'orders' && (
              <OrdersScreen
                lang={lang}
                orders={orders}
                onRefresh={loadAllData}
                onQuickReorder={handleQuickReorder}
              />
            )}
            {activeTab === 'profile' && (
              <ProfileScreen
                lang={lang}
                addresses={addresses}
                selectedAddress={selectedAddress}
                onSelectAddress={setSelectedAddress}
                onAddressCreated={(addr) => {
                  setAddresses((prev) => [addr, ...prev]);
                  setSelectedAddress(addr);
                }}
                orders={orders}
                onQuickReorder={handleQuickReorder}
              />
            )}
          </>
        )}
      </main>

      {!isAdminMode && (
        <BottomNav
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          cartCount={cartCount}
          activeOrderCount={activeOrderCount}
          lang={lang}
        />
      )}

      <ProductDetailModal
        product={selectedProduct}
        lang={lang}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <LocationPickerModal
        open={locationOpen}
        addresses={addresses}
        selectedAddress={selectedAddress}
        onSelect={setSelectedAddress}
        onClose={() => setLocationOpen(false)}
        lang={lang}
      />
    </div>
  );
}
