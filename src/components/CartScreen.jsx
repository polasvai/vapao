import React, { useState } from 'react';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Flame,
  Package,
  Clock,
  Tag,
  CreditCard,
  Banknote,
  Smartphone,
  CheckCircle2,
} from 'lucide-react';
import { T, formatBDT, formatCount } from '../i18n/translations';
import { api } from '../api/client';

export function CartScreen({
  lang,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
  selectedAddress,
  onOrderCreated,
}) {
  const t = T[lang];

  const [deliverySlot, setDeliverySlot] = useState('instant');
  const [paymentMethod, setPaymentMethod] = useState('bkash');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState('');

  if (cart.length === 0) {
    return (
      <div className="py-20 text-center space-y-4 max-w-md mx-auto">
        <div className="w-20 h-20 mx-auto rounded-full bg-brand-sand flex items-center justify-center text-brand-primary">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-brand-dark">{t.cartEmpty}</h2>
          <p className="text-sm text-brand-dark/65 mt-1">{t.cartEmptySub}</p>
        </div>
        <button
          type="button"
          onClick={onBrowseMenu}
          className="px-6 py-3 rounded-2xl bg-brand-primary text-white font-bold text-sm shadow-md hover:bg-brand-primary-dark transition-colors"
        >
          {t.browseMenu}
        </button>
      </div>
    );
  }

  const readyToEatItems = cart.filter((item) => item.product.category === 'ready-to-eat');
  const readyToCookItems = cart.filter((item) => item.product.category === 'ready-to-cook');

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee = subtotal >= 600 ? 0 : deliverySlot === 'instant' ? 40 : 30;
  const discount = appliedPromo ? appliedPromo.discount : 0;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const handleApplyPromo = async () => {
    setPromoError('');
    try {
      const res = await api.validatePromo(promoInput, subtotal);
      setAppliedPromo({ code: res.promo.code, discount: res.discount, promo: res.promo });
    } catch (err) {
      setAppliedPromo(null);
      setPromoError(err.message);
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setOrderError('');
    setSubmitting(true);
    try {
      const payload = {
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        address: selectedAddress || {
          label_bn: 'বাসা',
          label_en: 'Home',
          area: 'Dhanmondi 27, Dhaka',
          details: 'House 18, Road 27',
        },
        delivery_slot: deliverySlot,
        payment_method: paymentMethod,
        promo_code: appliedPromo?.code || '',
        items: cart.map((item) => ({
          product_id: item.product.id,
          variant_id: item.variant.id,
          quantity: item.quantity,
          addon_ids: item.addons.map((a) => a.id),
        })),
      };
      const res = await api.createOrder(payload);
      onClearCart();
      onOrderCreated(res.order);
    } catch (err) {
      setOrderError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const renderCartSection = (title, items, isKit) => {
    if (items.length === 0) return null;
    return (
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-brand-secondary/25 shadow-soft space-y-3">
        <div className="flex items-center gap-2 pb-2 border-b border-brand-sand">
          {isKit ? (
            <Package className="w-4 h-4 text-brand-accent" />
          ) : (
            <Flame className="w-4 h-4 text-brand-primary" />
          )}
          <h2 className="font-extrabold text-sm sm:text-base text-brand-dark">{title}</h2>
        </div>

        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.cartKey} className="flex items-start justify-between gap-3">
              <img
                src={item.product.image_url}
                alt={lang === 'bn' ? item.product.name_bn : item.product.name_en}
                className="w-16 h-16 rounded-xl object-cover bg-brand-sand shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm text-brand-dark truncate">
                  {lang === 'bn' ? item.product.name_bn : item.product.name_en}
                </h3>
                <p className="text-xs text-brand-dark/70">
                  {lang === 'bn' ? item.variant.label_bn : item.variant.label_en}
                </p>
                {item.addons.length > 0 && (
                  <p className="text-[11px] text-brand-accent font-medium mt-0.5">
                    + {item.addons.map((a) => (lang === 'bn' ? a.name_bn : a.name_en)).join(', ')}
                  </p>
                )}
                <div className="mt-2 flex items-center gap-2">
                  <div className="inline-flex items-center rounded-xl border border-brand-secondary/30 bg-brand-cream">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.cartKey, item.quantity - 1)}
                      className="p-1.5 text-brand-dark hover:text-brand-primary"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2 text-xs font-bold">
                      {formatCount(item.quantity, lang)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.cartKey, item.quantity + 1)}
                      className="p-1.5 text-brand-dark hover:text-brand-primary"
                      aria-label="Increase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.cartKey)}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="text-right font-extrabold text-sm text-brand-primary shrink-0">
                {formatBDT(item.unitPrice * item.quantity, lang)}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <form onSubmit={handleCheckout} className="space-y-4 pb-28 md:pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-xl sm:text-2xl font-extrabold text-brand-dark">{t.cartTitle}</h1>
        <span className="text-xs font-bold text-brand-accent bg-brand-accent/10 px-3 py-1 rounded-full">
          {t.freeDeliveryHint}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Items, Delivery Slot, Customer & Payment */}
        <div className="lg:col-span-7 space-y-4">
          {renderCartSection(t.readyToEatSection, readyToEatItems, false)}
          {renderCartSection(t.readyToCookSection, readyToCookItems, true)}

          {/* Delivery Slot */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-brand-secondary/25 shadow-soft space-y-2.5">
            <h2 className="font-extrabold text-sm sm:text-base text-brand-dark flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-primary" />
              {t.deliverySlot}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'instant', label: t.slotInstant },
                { id: 'morning', label: t.slotMorning },
                { id: 'evening', label: t.slotEvening },
              ].map((slot) => (
                <label
                  key={slot.id}
                  className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                    deliverySlot === slot.id
                      ? 'border-brand-primary bg-brand-cream'
                      : 'border-brand-secondary/20 hover:bg-brand-cream/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="deliverySlot"
                    value={slot.id}
                    checked={deliverySlot === slot.id}
                    onChange={() => setDeliverySlot(slot.id)}
                    className="accent-brand-primary mt-0.5"
                  />
                  <span className="text-xs font-semibold text-brand-dark leading-snug">{slot.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Customer Info & Payment */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-brand-secondary/25 shadow-soft space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-brand-dark/70 mb-1">
                  {t.customerName}
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'bn' ? 'আপনার নাম লিখুন' : 'Enter your full name'}
                  className="w-full px-3 py-2.5 rounded-xl border border-brand-secondary/30 text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-dark/70 mb-1">
                  {t.customerPhone}
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder={lang === 'bn' ? '০১XXXXXXXXX' : '+880 1XXXXXXXXX'}
                  className="w-full px-3 py-2.5 rounded-xl border border-brand-secondary/30 text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <div>
              <h2 className="font-extrabold text-sm text-brand-dark flex items-center gap-2 mb-2">
                <CreditCard className="w-4 h-4 text-brand-primary" />
                {t.paymentMethod}
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'cod', label: t.payCod, icon: Banknote, accent: 'text-brand-accent' },
                  { id: 'bkash', label: t.payBkash, icon: Smartphone, accent: 'text-pink-600' },
                  { id: 'nagad', label: t.payNagad, icon: Smartphone, accent: 'text-orange-600' },
                ].map((pm) => {
                  const Icon = pm.icon;
                  const selected = paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`p-3 rounded-xl border-2 text-center flex flex-col items-center gap-1.5 transition-all ${
                        selected
                          ? 'border-brand-primary bg-brand-cream shadow-sm'
                          : 'border-brand-secondary/20 bg-white hover:border-brand-secondary'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${pm.accent}`} />
                      <span className="text-[11px] sm:text-xs font-bold text-brand-dark leading-tight">
                        {pm.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Promo & Price Summary */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-brand-secondary/25 shadow-soft space-y-2">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-4 h-4 text-brand-dark/50 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder={t.promoPlaceholder}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-brand-secondary/30 text-sm uppercase focus:outline-none focus:border-brand-primary"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyPromo}
                className="px-4 py-2.5 rounded-xl bg-brand-dark text-white text-xs font-bold hover:bg-brand-primary transition-colors"
              >
                {t.apply}
              </button>
            </div>
            {appliedPromo && (
              <p className="text-xs font-bold text-brand-accent flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t.promoApplied}: {appliedPromo.code} (-{formatBDT(appliedPromo.discount, lang)})
              </p>
            )}
            {promoError && <p className="text-xs font-semibold text-red-600">{promoError}</p>}
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-brand-secondary/25 shadow-card space-y-2.5 text-sm">
            <div className="flex justify-between text-brand-dark/75">
              <span>{t.subtotal}</span>
              <span className="font-semibold">{formatBDT(subtotal, lang)}</span>
            </div>
            <div className="flex justify-between text-brand-dark/75">
              <span>{t.deliveryFee}</span>
              <span className="font-semibold text-brand-accent">
                {deliveryFee === 0 ? t.freeDelivery : formatBDT(deliveryFee, lang)}
              </span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-brand-accent font-semibold">
                <span>{t.discount}</span>
                <span>-{formatBDT(discount, lang)}</span>
              </div>
            )}
            <div className="pt-2.5 border-t border-brand-sand flex justify-between text-base sm:text-lg font-extrabold text-brand-dark">
              <span>{t.total}</span>
              <span className="text-brand-primary">{formatBDT(total, lang)}</span>
            </div>

            {orderError && <p className="text-xs font-bold text-red-600 pt-1">{orderError}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full py-3.5 rounded-2xl bg-brand-primary text-white font-extrabold text-sm shadow-md hover:bg-brand-primary-dark transition-all disabled:opacity-60"
            >
              {submitting ? t.placingOrder : `${t.placeOrder} • ${formatBDT(total, lang)}`}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
