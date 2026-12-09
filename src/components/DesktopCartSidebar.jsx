import React from 'react';
import { ShoppingBag, Plus, Minus, Trash2, ArrowRight, Flame, Package } from 'lucide-react';
import { T, formatBDT, formatCount } from '../i18n/translations';

export function DesktopCartSidebar({
  lang,
  cart,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) {
  const t = T[lang];
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const freeThreshold = 600;
  const remainingForFree = Math.max(0, freeThreshold - subtotal);

  return (
    <aside className="hidden lg:block lg:col-span-4">
      <div className="sticky top-24 bg-white rounded-3xl border border-brand-secondary/25 shadow-card p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-brand-sand">
          <h2 className="font-extrabold text-base text-brand-dark flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-brand-primary" />
            {t.cartTitle}
          </h2>
          <span className="px-2.5 py-0.5 rounded-full bg-brand-sand text-brand-primary text-xs font-extrabold">
            {formatCount(cart.reduce((s, i) => s + i.quantity, 0), lang)}
          </span>
        </div>

        {/* Free delivery progress */}
        <div className="rounded-2xl bg-brand-cream p-3 border border-brand-secondary/20 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-brand-dark/80">
              {remainingForFree === 0
                ? lang === 'bn'
                  ? 'ফ্রি ডেলিভারি আনলক হয়েছে!'
                  : 'Free delivery unlocked!'
                : lang === 'bn'
                ? `আরও ${formatBDT(remainingForFree, lang)} যোগ করলে ফ্রি ডেলিভারি`
                : `Add ${formatBDT(remainingForFree, lang)} for free delivery`}
            </span>
            <span className="text-brand-accent">{t.freeDelivery}</span>
          </div>
          <div className="h-1.5 bg-brand-sand rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-accent transition-all duration-300"
              style={{ width: `${Math.min(100, (subtotal / freeThreshold) * 100)}%` }}
            />
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-full bg-brand-sand/70 flex items-center justify-center text-brand-primary/70">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <p className="text-sm font-bold text-brand-dark">{t.cartEmpty}</p>
            <p className="text-xs text-brand-dark/60 max-w-[220px] mx-auto">{t.cartEmptySub}</p>
          </div>
        ) : (
          <>
            <div className="space-y-3 max-h-[42dvh] overflow-y-auto pr-1">
              {cart.map((item) => {
                const isKit = item.product.category === 'ready-to-cook';
                return (
                  <div
                    key={item.cartKey}
                    className="flex items-start gap-2.5 pb-3 border-b border-brand-sand last:border-b-0 last:pb-0"
                  >
                    <img
                      src={item.product.image_url}
                      alt={lang === 'bn' ? item.product.name_bn : item.product.name_en}
                      className="w-12 h-12 rounded-xl object-cover bg-brand-sand shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        {isKit ? (
                          <Package className="w-3 h-3 text-brand-accent shrink-0" />
                        ) : (
                          <Flame className="w-3 h-3 text-brand-primary shrink-0" />
                        )}
                        <h3 className="text-xs font-bold text-brand-dark truncate">
                          {lang === 'bn' ? item.product.name_bn : item.product.name_en}
                        </h3>
                      </div>
                      <p className="text-[11px] text-brand-dark/65 truncate">
                        {lang === 'bn' ? item.variant.label_bn : item.variant.label_en}
                      </p>
                      {item.addons.length > 0 && (
                        <p className="text-[10px] text-brand-accent truncate">
                          + {item.addons.map((a) => (lang === 'bn' ? a.name_bn : a.name_en)).join(', ')}
                        </p>
                      )}
                      <div className="mt-1.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-brand-secondary/30 bg-brand-cream">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, item.quantity - 1)}
                            className="p-1 text-brand-dark hover:text-brand-primary"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold">
                            {formatCount(item.quantity, lang)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, item.quantity + 1)}
                            className="p-1 text-brand-dark hover:text-brand-primary"
                            aria-label="Increase"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-extrabold text-brand-primary">
                            {formatBDT(item.unitPrice * item.quantity, lang)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            className="p-1 text-red-400 hover:text-red-600"
                            aria-label="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-brand-sand space-y-3">
              <div className="flex items-center justify-between text-sm font-extrabold">
                <span>{t.subtotal}</span>
                <span className="text-brand-primary text-base">{formatBDT(subtotal, lang)}</span>
              </div>
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="w-full py-3 px-4 rounded-2xl bg-brand-primary text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md hover:bg-brand-primary-dark transition-all"
              >
                <span>{lang === 'bn' ? 'চেকআউট করুন' : 'Proceed to Checkout'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
