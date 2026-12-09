import React, { useState } from 'react';
import { MapPin, Plus, Headphones, RotateCcw, Check } from 'lucide-react';
import { T, formatBDT } from '../i18n/translations';
import { api } from '../api/client';

export function ProfileScreen({
  lang,
  addresses,
  selectedAddress,
  onSelectAddress,
  onAddressCreated,
  orders,
  onQuickReorder,
}) {
  const t = T[lang];
  const [showForm, setShowForm] = useState(false);
  const [area, setArea] = useState('');
  const [details, setDetails] = useState('');
  const [phone, setPhone] = useState('+880 1711-223344');
  const [labelEn, setLabelEn] = useState('Home');

  const handleSave = async (e) => {
    e.preventDefault();
    if (!area.trim() || !details.trim()) return;
    const labelBn = labelEn === 'Home' ? 'বাসা' : labelEn === 'Office' ? 'অফিস' : 'অন্যান্য';
    const res = await api.createAddress({
      label_bn: labelBn,
      label_en: labelEn,
      area: area.trim(),
      details: details.trim(),
      phone: phone.trim(),
      is_default: true,
    });
    onAddressCreated(res.address);
    setArea('');
    setDetails('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6 pb-24 md:pb-12">
      <h1 className="text-xl sm:text-2xl font-extrabold text-brand-dark">{t.profileTitle}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Saved Addresses */}
        <section className="lg:col-span-6 bg-white rounded-2xl p-4 sm:p-5 border border-brand-secondary/25 shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-sm sm:text-base text-brand-dark flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-primary" />
              {t.savedAddresses}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm((s) => !s)}
              className="text-xs font-bold text-brand-primary flex items-center gap-1 hover:underline"
            >
              <Plus className="w-3.5 h-3.5" />
              {t.addAddress}
            </button>
          </div>

          <div className="space-y-2">
            {addresses.map((addr) => {
              const active = selectedAddress?.id === addr.id;
              return (
                <button
                  key={addr.id}
                  type="button"
                  onClick={() => onSelectAddress(addr)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start justify-between gap-2 ${
                    active
                      ? 'border-brand-primary bg-brand-cream'
                      : 'border-brand-secondary/20 hover:bg-brand-cream/40'
                  }`}
                >
                  <div>
                    <div className="font-bold text-xs sm:text-sm text-brand-primary">
                      {lang === 'bn' ? addr.label_bn : addr.label_en} • {addr.area}
                    </div>
                    <div className="text-xs text-brand-dark/80 mt-0.5">{addr.details}</div>
                    <div className="text-[11px] text-brand-dark/60 mt-0.5">{addr.phone}</div>
                  </div>
                  {active && <Check className="w-4 h-4 text-brand-primary shrink-0 mt-1" />}
                </button>
              );
            })}
          </div>

          {showForm && (
            <form onSubmit={handleSave} className="pt-3 border-t border-brand-sand space-y-2.5">
              <div className="flex gap-2">
                {['Home', 'Office', 'Other'].map((lbl) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setLabelEn(lbl)}
                    className={`px-3 py-1 rounded-full text-xs font-bold border ${
                      labelEn === lbl
                        ? 'bg-brand-primary text-white border-brand-primary'
                        : 'bg-white text-brand-dark border-brand-secondary/30'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <input
                type="text"
                required
                placeholder={lang === 'bn' ? 'এলাকা (যেমন: উত্তরা সেক্টর ৭, ঢাকা)' : 'Area (e.g. Uttara Sector 7, Dhaka)'}
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-brand-secondary/30 text-xs"
              />
              <input
                type="text"
                required
                placeholder={lang === 'bn' ? 'বাড়ি/রোড/ফ্ল্যাট নং' : 'House / Road / Flat details'}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-brand-secondary/30 text-xs"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-brand-secondary/30 text-xs"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-brand-primary text-white text-xs font-bold"
              >
                {t.saveAddress}
              </button>
            </form>
          )}
        </section>

        {/* Right Column: Recent Orders & Customer Support */}
        <div className="lg:col-span-6 space-y-5">
          <section className="bg-white rounded-2xl p-4 sm:p-5 border border-brand-secondary/25 shadow-soft space-y-3">
            <h2 className="font-extrabold text-sm sm:text-base text-brand-dark">{t.pastOrders}</h2>
            <div className="space-y-2.5">
              {orders.slice(0, 3).map((order) => (
                <div
                  key={order.id}
                  className="p-3 rounded-xl bg-brand-cream/70 border border-brand-secondary/20 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-brand-primary">{order.order_number}</div>
                    <div className="text-xs text-brand-dark truncate">
                      {order.items.map((i) => (lang === 'bn' ? i.product_name_bn : i.product_name_en)).join(', ')}
                    </div>
                    <div className="text-xs font-bold text-brand-dark/80">
                      {formatBDT(order.total, lang)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onQuickReorder(order)}
                    className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-brand-primary/30 text-brand-primary text-xs font-bold hover:bg-brand-primary hover:text-white transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    {t.reorderOneTap}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-gradient-to-r from-brand-dark to-[#5A2D14] text-white p-5 sm:p-6 shadow-card space-y-3">
            <div className="flex items-center gap-2.5">
              <Headphones className="w-5 h-5 text-brand-secondary" />
              <h2 className="font-extrabold text-base">{t.supportTitle}</h2>
            </div>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">{t.supportDesc}</p>
            <a
              href="tel:0961282726"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-secondary text-brand-dark font-extrabold text-xs hover:brightness-105 transition-all"
            >
              <Headphones className="w-4 h-4" />
              {t.callSupport}
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
