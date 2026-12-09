import React, { useState } from 'react';
import { Search, Flame, Package } from 'lucide-react';
import { T } from '../i18n/translations';
import { ProductCard } from './ProductCard';
import { DesktopCartSidebar } from './DesktopCartSidebar';

export function CategoriesScreen({
  lang,
  products,
  activeCategory,
  onSelectCategory,
  onSelectProduct,
  cart,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) {
  const t = T[lang];
  const [query, setQuery] = useState('');

  const filtered = products.filter((p) => {
    const matchesCat = p.category === activeCategory;
    if (!matchesCat) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      p.name_bn.toLowerCase().includes(q) ||
      p.name_en.toLowerCase().includes(q) ||
      p.description_bn.toLowerCase().includes(q) ||
      p.description_en.toLowerCase().includes(q)
    );
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pb-24 md:pb-12">
      <div className="lg:col-span-8 space-y-4">
        {/* Search & Filter Row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-brand-dark/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-brand-secondary/30 text-sm text-brand-dark placeholder:text-brand-dark/45 focus:outline-none focus:border-brand-primary shadow-soft"
            />
          </div>

          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectCategory('ready-to-eat')}
              className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
                activeCategory === 'ready-to-eat'
                  ? 'bg-brand-primary text-white shadow-sm'
                  : 'bg-white text-brand-dark border border-brand-secondary/25'
              }`}
            >
              <Flame className="w-4 h-4" />
              {t.readyToEat}
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('ready-to-cook')}
              className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
                activeCategory === 'ready-to-cook'
                  ? 'bg-brand-accent text-white shadow-sm'
                  : 'bg-white text-brand-dark border border-brand-secondary/25'
              }`}
            >
              <Package className="w-4 h-4" />
              {t.readyToCook}
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              lang={lang}
              onSelect={onSelectProduct}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-sm text-brand-dark/60">
            {lang === 'bn' ? 'কোনো পিঠা বা কিট পাওয়া যায়নি।' : 'No matching items found.'}
          </div>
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
  );
}
