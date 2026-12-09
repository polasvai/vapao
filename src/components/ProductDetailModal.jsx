import React, { useEffect, useRef, useState } from 'react';
import { X, Plus, Minus, ChevronDown, ChevronUp, Flame, Package, Check, Sparkles } from 'lucide-react';
import { T, formatBDT, formatCount } from '../i18n/translations';

export function ProductDetailModal({ product, lang, onClose, onAddToCart }) {
  const dialogRef = useRef(null);
  const t = T[lang];

  const [selectedVariantId, setSelectedVariantId] = useState(null);
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      const firstAvailable =
        product.variants.find((v) => product.category !== 'ready-to-cook' || v.stock_qty > 0) ||
        product.variants[0];
      setSelectedVariantId(firstAvailable?.id || null);
      setSelectedAddonIds([]);
      setQuantity(1);
      setGuideOpen(product.category === 'ready-to-cook');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  const handleDialogClick = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (outside) {
      onClose();
    }
  };

  if (!product) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const isKit = product.category === 'ready-to-cook';
  const name = lang === 'bn' ? product.name_bn : product.name_en;
  const desc = lang === 'bn' ? product.description_bn : product.description_en;

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  const selectedAddons = (product.addons || []).filter((a) => selectedAddonIds.includes(a.id));
  const addonsSum = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = (selectedVariant?.price || 0) + addonsSum;
  const totalPrice = unitPrice * quantity;

  const maxStock = isKit ? selectedVariant?.stock_qty ?? 0 : 99;
  const isOutOfStock = isKit && maxStock <= 0;

  const toggleAddon = (id) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    if (!selectedVariant || isOutOfStock) return;
    onAddToCart({
      product,
      variant: selectedVariant,
      addons: selectedAddons,
      quantity,
      unitPrice,
      lineTotal: totalPrice,
    });
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleDialogClick}
      aria-labelledby="product-modal-title"
      className="m-auto w-full max-w-lg md:max-w-3xl rounded-3xl bg-white p-0 shadow-2xl border border-brand-secondary/30 max-h-[90dvh] overflow-y-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left column on desktop: Image + How to Make Guide */}
        <div className="md:col-span-5 bg-brand-cream/60 md:border-r border-brand-sand flex flex-col">
          <div className="relative h-56 md:h-64 bg-brand-sand overflow-hidden shrink-0">
            <img src={product.image_url} alt={name} className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="md:hidden absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm text-brand-dark flex items-center justify-center shadow-md hover:bg-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <span
              className={`absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm flex items-center gap-1.5 ${
                isKit ? 'bg-brand-accent' : 'bg-brand-primary'
              }`}
            >
              {isKit ? <Package className="w-3.5 h-3.5" /> : <Flame className="w-3.5 h-3.5" />}
              {isKit ? t.readyToCook : t.readyToEat}
            </span>
          </div>

          {isKit && (
            <div className="p-4 hidden md:block">
              <div className="rounded-2xl border border-brand-accent/30 bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setGuideOpen((o) => !o)}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between text-left font-bold text-xs text-brand-accent"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {t.howToMakeTitle}
                  </span>
                  {guideOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {guideOpen && (
                  <div className="px-3.5 pb-3.5 space-y-2 border-t border-brand-accent/15 pt-2.5">
                    {[
                      { num: '১', numEn: '1', title: t.step1Title, desc: t.step1Desc },
                      { num: '২', numEn: '2', title: t.step2Title, desc: t.step2Desc },
                      { num: '৩', numEn: '3', title: t.step3Title, desc: t.step3Desc },
                    ].map((step) => (
                      <div key={step.numEn} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-brand-accent text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {lang === 'bn' ? step.num : step.numEn}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-brand-dark">{step.title}</p>
                          <p className="text-[11px] text-brand-dark/75 leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right column on desktop: Details, Variants, Add-ons & CTA */}
        <div className="md:col-span-7 p-5 space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 id="product-modal-title" className="text-xl font-extrabold text-brand-dark">
                  {name}
                </h1>
                <p className="mt-1.5 text-sm text-brand-dark/75 leading-relaxed">{desc}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="hidden md:flex w-8 h-8 rounded-full bg-brand-sand text-brand-dark items-center justify-center hover:bg-brand-secondary/40 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Variant / Size Selector */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-brand-dark/60 mb-2.5">
                {t.selectVariant}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.variants.map((v) => {
                  const selected = v.id === selectedVariant?.id;
                  const soldOut = isKit && v.stock_qty <= 0;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      disabled={soldOut}
                      onClick={() => {
                        setSelectedVariantId(v.id);
                        if (isKit && quantity > v.stock_qty) {
                          setQuantity(Math.max(1, v.stock_qty));
                        }
                      }}
                      className={`text-left p-3 rounded-2xl border-2 transition-all ${
                        soldOut
                          ? 'border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed'
                          : selected
                          ? 'border-brand-primary bg-brand-cream shadow-sm'
                          : 'border-brand-secondary/20 bg-white hover:border-brand-secondary'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-brand-dark">
                          {lang === 'bn' ? v.label_bn : v.label_en}
                        </span>
                        <span className="font-extrabold text-sm text-brand-primary">
                          {formatBDT(v.price, lang)}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px]">
                        <span className="text-brand-dark/70">
                          {lang === 'bn' ? v.serving_info_bn : v.serving_info_en}
                        </span>
                        {isKit && (
                          <span
                            className={`font-semibold ${
                              soldOut
                                ? 'text-red-600'
                                : v.stock_qty <= 5
                                ? 'text-amber-600'
                                : 'text-brand-accent'
                            }`}
                          >
                            {soldOut
                              ? t.outOfStock
                              : `${formatCount(v.stock_qty, lang)} ${t.leftInStock}`}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add-ons Checkboxes */}
            {product.addons?.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-brand-dark/60 mb-2.5">
                  {t.addonsTitle}
                </h2>
                <div className="space-y-2">
                  {product.addons.map((addon) => {
                    const checked = selectedAddonIds.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-colors ${
                          checked
                            ? 'border-brand-primary bg-brand-cream'
                            : 'border-brand-secondary/25 bg-white hover:bg-brand-cream/50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="sr-only"
                          />
                          <span
                            className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                              checked
                                ? 'bg-brand-primary border-brand-primary text-white'
                                : 'border-brand-dark/30 bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </span>
                          <span className="text-sm font-medium text-brand-dark">
                            {lang === 'bn' ? addon.name_bn : addon.name_en}
                          </span>
                        </div>
                        <span className="text-sm font-bold text-brand-primary">
                          +{formatBDT(addon.price, lang)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mobile-only collapsible How to Make guide */}
            {isKit && (
              <div className="md:hidden rounded-2xl border border-brand-accent/30 bg-brand-accent/5 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setGuideOpen((o) => !o)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left font-bold text-sm text-brand-accent"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    {t.howToMakeTitle}
                  </span>
                  {guideOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {guideOpen && (
                  <div className="px-4 pb-4 space-y-2.5 border-t border-brand-accent/15 pt-3">
                    {[
                      { num: '১', numEn: '1', title: t.step1Title, desc: t.step1Desc },
                      { num: '২', numEn: '2', title: t.step2Title, desc: t.step2Desc },
                      { num: '৩', numEn: '3', title: t.step3Title, desc: t.step3Desc },
                    ].map((step) => (
                      <div key={step.numEn} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-brand-accent text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {lang === 'bn' ? step.num : step.numEn}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-brand-dark">{step.title}</p>
                          <p className="text-xs text-brand-dark/75 leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quantity + Add to Cart Bar */}
          <div className="sticky bottom-0 bg-white pt-3 pb-1 border-t border-brand-sand flex items-center gap-3">
            <div className="flex items-center rounded-2xl border border-brand-secondary/30 bg-brand-cream">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-3 text-brand-dark hover:text-brand-primary"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-bold text-sm">
                {formatCount(quantity, lang)}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(maxStock || 1, q + 1))}
                className="p-3 text-brand-dark hover:text-brand-primary"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleAdd}
              className={`flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm flex items-center justify-between transition-all shadow-md ${
                isOutOfStock
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-brand-primary text-white hover:bg-brand-primary-dark active:scale-[0.99]'
              }`}
            >
              <span>{isOutOfStock ? t.outOfStock : t.addToCart}</span>
              <span className="font-extrabold">{formatBDT(totalPrice, lang)}</span>
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
