import React from 'react';
import { Flame, Package, Plus, Clock } from 'lucide-react';
import { formatBDT } from '../i18n/translations';

export function ProductCard({ product, lang, onSelect }) {
  const isKit = product.category === 'ready-to-cook';
  const name = lang === 'bn' ? product.name_bn : product.name_en;
  const desc = lang === 'bn' ? product.description_bn : product.description_en;
  const badge = lang === 'bn' ? product.badge_bn : product.badge_en;
  const prep = lang === 'bn' ? product.prep_time_bn : product.prep_time_en;

  const minPrice = product.variants?.length
    ? Math.min(...product.variants.map((v) => v.price))
    : 0;

  const totalStock = isKit
    ? (product.variants || []).reduce((sum, v) => sum + (v.stock_qty || 0), 0)
    : 99;

  return (
    <article
      onClick={() => onSelect(product)}
      className="group cursor-pointer bg-white rounded-2xl border border-brand-secondary/20 shadow-card overflow-hidden flex flex-col hover:border-brand-primary/40 hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-sand">
        <img
          src={product.image_url}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {badge && (
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[11px] font-bold text-white shadow-sm flex items-center gap-1 ${
              isKit ? 'bg-brand-accent' : 'bg-brand-primary'
            }`}
          >
            {isKit ? <Package className="w-3 h-3" /> : <Flame className="w-3 h-3" />}
            {badge}
          </span>
        )}
        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-semibold text-brand-dark flex items-center gap-1 shadow-sm">
          <Clock className="w-3 h-3 text-brand-primary" />
          {prep}
        </span>
      </div>

      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <h3 className="font-bold text-sm sm:text-base text-brand-dark leading-snug line-clamp-1">
            {name}
          </h3>
          <p className="mt-1 text-xs text-brand-dark/70 line-clamp-2 leading-relaxed">
            {desc}
          </p>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-brand-sand">
          <div>
            <span className="text-[11px] text-brand-dark/60 block leading-none">
              {lang === 'bn' ? 'শুরু' : 'From'}
            </span>
            <span className="text-base font-extrabold text-brand-primary">
              {formatBDT(minPrice, lang)}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(product);
            }}
            disabled={isKit && totalStock === 0}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              isKit && totalStock === 0
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-brand-primary text-white hover:bg-brand-primary-dark shadow-sm'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            {isKit && totalStock === 0
              ? lang === 'bn'
                ? 'স্টক শেষ'
                : 'Sold Out'
              : lang === 'bn'
              ? 'বাছাই করুন'
              : 'Select'}
          </button>
        </div>
      </div>
    </article>
  );
}
