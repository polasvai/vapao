import React, { useState } from 'react';
import {
  ClipboardList,
  Boxes,
  CheckCircle2,
  Flame,
  Bike,
  PackageCheck,
  XCircle,
  Save,
  ArrowLeft,
  LogOut,
} from 'lucide-react';
import { T, formatBDT, formatCount } from '../i18n/translations';
import { api } from '../api/client';

const STATUS_OPTIONS = [
  { value: 'confirmed', label_bn: 'কনফার্মড', label_en: 'Confirmed', icon: CheckCircle2 },
  { value: 'preparing', label_bn: 'ভাপানো হচ্ছে', label_en: 'Preparing', icon: Flame },
  { value: 'out_for_delivery', label_bn: 'ডেলিভারির পথে', label_en: 'Out for Delivery', icon: Bike },
  { value: 'delivered', label_bn: 'সম্পন্ন', label_en: 'Delivered', icon: PackageCheck },
  { value: 'cancelled', label_bn: 'বাতিল', label_en: 'Cancelled', icon: XCircle },
];

export function AdminDashboard({ lang, orders, products, onRefreshData, onExitAdmin, onLogout }) {
  const t = T[lang];
  const [tab, setTab] = useState('orders');
  const [stockDrafts, setStockDrafts] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    setSavingId(`order-${orderId}`);
    try {
      await api.updateOrderStatus(orderId, newStatus);
      await onRefreshData();
      showToast(lang === 'bn' ? 'অর্ডার স্ট্যাটাস আপডেট হয়েছে' : 'Order status updated');
    } catch (err) {
      if (err.status === 401 && onLogout) onLogout();
      else showToast(err.message);
    } finally {
      setSavingId(null);
    }
  };

  const handleStockSave = async (variantId, fallbackQty) => {
    const qty = stockDrafts[variantId] !== undefined ? Number(stockDrafts[variantId]) : fallbackQty;
    setSavingId(`var-${variantId}`);
    try {
      await api.updateVariantStock(variantId, qty);
      await onRefreshData();
      showToast(lang === 'bn' ? 'স্টক আপডেট হয়েছে' : 'Stock updated');
    } catch (err) {
      if (err.status === 401 && onLogout) onLogout();
      else showToast(err.message);
    } finally {
      setSavingId(null);
    }
  };

  const kitProducts = products.filter((p) => p.category === 'ready-to-cook');
  const activeOrdersCount = orders.filter((o) =>
    ['confirmed', 'preparing', 'out_for_delivery'].includes(o.status)
  ).length;
  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);
  const lowStockCount = kitProducts.reduce(
    (sum, p) => sum + p.variants.filter((v) => v.stock_qty <= 10).length,
    0
  );

  return (
    <div className="space-y-6 pb-16">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-brand-dark">{t.adminTitle}</h1>
          <p className="text-xs sm:text-sm text-brand-dark/65">
            {lang === 'bn'
              ? 'SQLite ডাটাবেস দ্বারা পরিচালিত রিয়েল-টাইম অর্ডার ও স্টক'
              : 'Real-time orders & stock backed by SQLite'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm font-bold text-red-700 hover:bg-red-100"
          >
            <LogOut className="w-4 h-4" />
            {lang === 'bn' ? 'লগআউট' : 'Logout'}
          </button>
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-brand-secondary/30 text-xs sm:text-sm font-bold text-brand-dark hover:border-brand-primary"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.backToShop}
          </button>
        </div>
      </div>

      {toast && (
        <div className="px-4 py-2.5 rounded-xl bg-brand-accent text-white text-xs sm:text-sm font-bold shadow-sm">
          {toast}
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl p-4 border border-brand-secondary/25 shadow-soft">
          <div className="text-xs font-bold text-brand-dark/60">
            {lang === 'bn' ? 'মোট অর্ডার' : 'Total Orders'}
          </div>
          <div className="text-2xl font-extrabold text-brand-dark mt-1">
            {formatCount(orders.length, lang)}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-brand-secondary/25 shadow-soft">
          <div className="text-xs font-bold text-brand-dark/60">
            {lang === 'bn' ? 'চলমান অর্ডার' : 'Active Orders'}
          </div>
          <div className="text-2xl font-extrabold text-brand-primary mt-1">
            {formatCount(activeOrdersCount, lang)}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-brand-secondary/25 shadow-soft">
          <div className="text-xs font-bold text-brand-dark/60">
            {lang === 'bn' ? 'মোট বিক্রয়' : 'Total Revenue'}
          </div>
          <div className="text-2xl font-extrabold text-brand-accent mt-1">
            {formatBDT(totalRevenue, lang)}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-brand-secondary/25 shadow-soft">
          <div className="text-xs font-bold text-brand-dark/60">
            {lang === 'bn' ? 'কম স্টক কিট' : 'Low Stock Kits'}
          </div>
          <div className="text-2xl font-extrabold text-brand-secondary mt-1">
            {formatCount(lowStockCount, lang)}
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex gap-2 p-1 rounded-2xl bg-brand-sand border border-brand-secondary/25 max-w-md">
        <button
          type="button"
          onClick={() => setTab('orders')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
            tab === 'orders' ? 'bg-brand-dark text-white shadow-sm' : 'text-brand-dark'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          {t.adminOrdersTab}
        </button>
        <button
          type="button"
          onClick={() => setTab('stock')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
            tab === 'stock' ? 'bg-brand-dark text-white shadow-sm' : 'text-brand-dark'
          }`}
        >
          <Boxes className="w-4 h-4" />
          {t.adminStockTab}
        </button>
      </div>

      {/* Orders Management */}
      {tab === 'orders' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-brand-secondary/25 shadow-soft space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-extrabold text-sm text-brand-primary">
                    {order.order_number}
                  </span>
                  <span className="ml-2 text-xs font-semibold text-brand-dark/70">
                    {order.customer_name} • {order.customer_phone}
                  </span>
                </div>
                <span className="font-extrabold text-sm text-brand-dark">
                  {formatBDT(order.total, lang)} ({order.payment_method.toUpperCase()})
                </span>
              </div>

              <div className="text-xs text-brand-dark/80 bg-brand-cream rounded-xl p-3 space-y-1">
                {order.items.map((it) => (
                  <div key={it.id} className="flex justify-between">
                    <span>
                      {it.quantity}× {lang === 'bn' ? it.product_name_bn : it.product_name_en} (
                      {lang === 'bn' ? it.variant_label_bn : it.variant_label_en})
                    </span>
                    <span className="font-semibold">{formatBDT(it.line_total, lang)}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-xs text-brand-dark/65">
                  {order.address?.area} — {order.delivery_slot}
                </span>
                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-brand-dark/70">{t.updateStatus}:</label>
                  <select
                    value={order.status}
                    disabled={savingId === `order-${order.id}`}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-brand-secondary/40 bg-brand-cream text-xs font-bold text-brand-dark focus:outline-none focus:border-brand-primary"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {lang === 'bn' ? opt.label_bn : opt.label_en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Ready-to-Cook Stock Management */}
      {tab === 'stock' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {kitProducts.map((kit) => (
            <div
              key={kit.id}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-brand-secondary/25 shadow-soft space-y-3"
            >
              <div className="flex items-center gap-3 pb-2 border-b border-brand-sand">
                <img
                  src={kit.image_url}
                  alt={kit.name_en}
                  className="w-12 h-12 rounded-xl object-cover bg-brand-sand"
                />
                <div>
                  <h3 className="font-extrabold text-sm text-brand-dark">
                    {lang === 'bn' ? kit.name_bn : kit.name_en}
                  </h3>
                  <p className="text-xs text-brand-dark/65">
                    {lang === 'bn' ? 'রেডি-টু-কুক প্যাকেজ স্টক' : 'Ready-to-Cook Package Stock'}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {kit.variants.map((variant) => {
                  const val =
                    stockDrafts[variant.id] !== undefined
                      ? stockDrafts[variant.id]
                      : variant.stock_qty;
                  return (
                    <div
                      key={variant.id}
                      className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-brand-cream/70 border border-brand-secondary/20"
                    >
                      <div>
                        <div className="text-xs font-bold text-brand-dark">
                          {lang === 'bn' ? variant.label_bn : variant.label_en}
                        </div>
                        <div className="text-[11px] text-brand-dark/65">
                          {lang === 'bn' ? variant.serving_info_bn : variant.serving_info_en} •{' '}
                          {formatBDT(variant.price, lang)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="0"
                          value={val}
                          onChange={(e) =>
                            setStockDrafts((prev) => ({
                              ...prev,
                              [variant.id]: e.target.value,
                            }))
                          }
                          className="w-20 px-2.5 py-1.5 rounded-xl border border-brand-secondary/40 bg-white text-center text-xs font-bold"
                        />
                        <button
                          type="button"
                          disabled={savingId === `var-${variant.id}`}
                          onClick={() => handleStockSave(variant.id, variant.stock_qty)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-brand-accent text-white text-xs font-bold hover:brightness-105 disabled:opacity-60"
                        >
                          <Save className="w-3.5 h-3.5" />
                          {t.saveStock}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
