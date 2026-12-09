import React from 'react';
import { Flame, Package, Sparkles, RotateCcw, ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { T, formatBDT } from '../i18n/translations';
import { ProductCard } from './ProductCard';
import { DesktopCartSidebar } from './DesktopCartSidebar';

export function HomeScreen({
  lang,
  products,
  activeCategory,
  onSelectCategory,
  onSelectProduct,
  onNavigateCategories,
  orders,
  onQuickReorder,
  cart,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) {
  const t = T[lang];

  const popularProducts = products.filter((p) => p.is_popular && p.category === activeCategory);
  const comboProducts = products.filter((p) => p.is_combo);
  const recentOrders = orders.slice(0, 2);

  return (
    <div className="space-y-6 pb-24 md:pb-12">
      {/* Full-width Desktop & Mobile Hero Promotional Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-primary via-[#D84315] to-[#8E2A0B] text-white p-5 sm:p-8 lg:p-10 shadow-card">
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-brand-secondary/20 blur-3xl pointer-events-none" />
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-6">
          <div className="md:col-span-7 space-y-3.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-bold text-brand-sand">
              <Sparkles className="w-3.5 h-3.5 text-brand-secondary" />
              {t.heroPromo}
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
              {t.heroTitle}
            </h1>
            <p className="text-xs sm:text-sm lg:text-base text-white/90 leading-relaxed max-w-xl">
              {t.heroSubtitle}
            </p>
            <div className="pt-1 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('ready-to-eat');
                  onNavigateCategories();
                }}
                className="px-5 py-2.5 rounded-xl bg-brand-secondary text-brand-dark font-extrabold text-xs sm:text-sm shadow-sm hover:brightness-105 transition-all"
              >
                {t.orderHotNow}
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('ready-to-cook');
                  onNavigateCategories();
                }}
                className="px-5 py-2.5 rounded-xl bg-white/15 text-white border border-white/25 font-bold text-xs sm:text-sm hover:bg-white/25 transition-all"
              >
                {t.exploreKits}
              </button>
            </div>

            {/* Desktop Highlights Strip */}
            <div className="hidden sm:flex flex-wrap items-center gap-4 pt-2 text-xs text-white/90 font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-brand-secondary" />
                {lang === 'bn' ? '৩০–৪৫ মিনিটে গরম ডেলিভারি' : '30–45 min Hot Delivery'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-secondary" />
                {lang === 'bn' ? '১০০% খাঁটি খেজুরের গুড়' : '100% Pure Khejur Gur'}
              </span>
            </div>
          </div>

          <div className="hidden md:flex md:col-span-5 items-center justify-end gap-4">
            <div className="relative flex flex-col items-center">
              <div className="flex gap-2 mb-1.5">
                <span className="w-2 h-5 rounded-full bg-white/60 animate-steam" />
                <span className="w-2 h-6 rounded-full bg-white/75 animate-steam [animation-delay:0.5s]" />
                <span className="w-2 h-5 rounded-full bg-white/60 animate-steam [animation-delay:1s]" />
              </div>
              <img
                src="/logo.jpeg"
                alt="Vapao"
                className="w-36 h-36 lg:w-44 lg:h-44 rounded-full object-cover border-4 border-brand-secondary shadow-2xl"
              />
            </div>
            <img
              src="/images/classic-bhapa.jpg"
              alt="Steaming Hot Bhapa Pitha"
              className="hidden lg:block w-36 h-44 rounded-2xl object-cover border-2 border-white/30 shadow-xl rotate-3"
            />
          </div>
        </div>
      </section>

      {/* Main Content + Desktop Sticky Cart Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Prominent Dual Category Switcher */}
          <section aria-label="Category Switcher">
            <div className="grid grid-cols-2 gap-3 p-1.5 rounded-2xl bg-brand-sand border border-brand-secondary/25">
              <button
                type="button"
                onClick={() => onSelectCategory('ready-to-eat')}
                className={`flex items-center justify-center gap-2.5 py-3 px-3 rounded-xl transition-all ${
                  activeCategory === 'ready-to-eat'
                    ? 'bg-brand-primary text-white shadow-md'
                    : 'text-brand-dark hover:bg-white/60'
                }`}
              >
                <Flame className="w-5 h-5 shrink-0" />
                <div className="text-left">
                  <div className="font-extrabold text-xs sm:text-sm leading-tight">{t.readyToEat}</div>
                  <div
                    className={`text-[10px] sm:text-xs ${
                      activeCategory === 'ready-to-eat' ? 'text-white/85' : 'text-brand-dark/65'
                    }`}
                  >
                    {t.readyToEatSub}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectCategory('ready-to-cook')}
                className={`flex items-center justify-center gap-2.5 py-3 px-3 rounded-xl transition-all ${
                  activeCategory === 'ready-to-cook'
                    ? 'bg-brand-accent text-white shadow-md'
                    : 'text-brand-dark hover:bg-white/60'
                }`}
              >
                <Package className="w-5 h-5 shrink-0" />
                <div className="text-left">
                  <div className="font-extrabold text-xs sm:text-sm leading-tight">{t.readyToCook}</div>
                  <div
                    className={`text-[10px] sm:text-xs ${
                      activeCategory === 'ready-to-cook' ? 'text-white/85' : 'text-brand-dark/65'
                    }`}
                  >
                    {t.readyToCookSub}
                  </div>
                </div>
              </button>
            </div>
          </section>

          {/* Popular Items */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-extrabold text-brand-dark">{t.popularItems}</h2>
              <button
                type="button"
                onClick={onNavigateCategories}
                className="text-xs sm:text-sm font-bold text-brand-primary flex items-center gap-1 hover:underline"
              >
                {t.viewAll}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {popularProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          </section>

          {/* Combo Deals */}
          {comboProducts.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-brand-dark">{t.comboDeals}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {comboProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    lang={lang}
                    onSelect={onSelectProduct}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Quick Re-order Section */}
          {recentOrders.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-brand-dark flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-brand-primary" />
                {t.quickReorder}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl p-3.5 border border-brand-secondary/25 shadow-soft flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-brand-primary">{order.order_number}</div>
                      <div className="text-sm font-bold text-brand-dark truncate">
                        {order.items
                          .map((it) => (lang === 'bn' ? it.product_name_bn : it.product_name_en))
                          .join(', ')}
                      </div>
                      <div className="text-xs text-brand-dark/65 mt-0.5">
                        {formatBDT(order.total, lang)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickReorder(order)}
                      className="shrink-0 px-3 py-2 rounded-xl bg-brand-sand text-brand-primary font-bold text-xs hover:bg-brand-primary hover:text-white transition-colors"
                    >
                      {t.reorderOneTap}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <DesktopCartSidebar
          lang={lang}
          cart={cart}
          onUpdateQty={onUpdateQty}
          onRemoveItem={onRemoveItem}
          onProceedToCheckout={onProceedToCheckout}
        />
      </div>
    </div>
  );
}
