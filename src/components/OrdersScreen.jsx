import React from 'react';
import {
  CheckCircle2,
  Flame,
  Bike,
  PackageCheck,
  Phone,
  RotateCcw,
  RefreshCw,
} from 'lucide-react';
import { T, formatBDT } from '../i18n/translations';

const STEPS = [
  { key: 'confirmed', icon: CheckCircle2, labelKey: 'statusConfirmed' },
  { key: 'preparing', icon: Flame, labelKey: 'statusPreparing' },
  { key: 'out_for_delivery', icon: Bike, labelKey: 'statusOut' },
  { key: 'delivered', icon: PackageCheck, labelKey: 'statusDelivered' },
];

export function OrdersScreen({ lang, orders, onRefresh, onQuickReorder }) {
  const t = T[lang];

  const activeOrder = orders.find((o) =>
    ['confirmed', 'preparing', 'out_for_delivery'].includes(o.status)
  );
  const pastOrders = orders.filter((o) => o.id !== activeOrder?.id);

  const activeStepIdx = activeOrder
    ? STEPS.findIndex((s) => s.key === activeOrder.status)
    : -1;

  return (
    <div className="space-y-6 pb-24 md:pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-xl sm:text-2xl font-extrabold text-brand-dark">{t.ordersTitle}</h1>
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-brand-secondary/30 text-xs font-bold text-brand-dark hover:border-brand-primary"
        >
          <RefreshCw className="w-3.5 h-3.5 text-brand-primary" />
          {lang === 'bn' ? 'রিফ্রেশ' : 'Refresh'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live Order Tracker */}
        <div className="lg:col-span-7">
          {activeOrder ? (
            <section className="bg-white rounded-3xl p-5 sm:p-6 border border-brand-primary/30 shadow-card space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                    {t.liveTracking}
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-brand-dark">
                    {activeOrder.order_number}
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs sm:text-sm font-extrabold">
                  {formatBDT(activeOrder.total, lang)}
                </span>
              </div>

              {/* 4-step Progress Bar */}
              <div className="relative flex items-start justify-between pt-2">
                <div className="absolute top-6 left-6 right-6 h-1 bg-brand-sand rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-primary transition-all duration-500"
                    style={{ width: `${Math.max(0, (activeStepIdx / (STEPS.length - 1)) * 100)}%` }}
                  />
                </div>

                {STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const done = idx <= activeStepIdx;
                  const current = idx === activeStepIdx;
                  return (
                    <div key={step.key} className="relative z-10 flex flex-col items-center w-1/4 text-center px-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                          done
                            ? 'bg-brand-primary border-brand-primary text-white shadow-sm'
                            : 'bg-white border-brand-secondary/30 text-brand-dark/35'
                        } ${current ? 'ring-4 ring-brand-primary/20 scale-110' : ''}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span
                        className={`mt-2 text-[10px] sm:text-xs leading-tight ${
                          done ? 'font-bold text-brand-dark' : 'text-brand-dark/45'
                        }`}
                      >
                        {t[step.labelKey]}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Rider Info */}
              <div className="rounded-2xl bg-brand-cream p-3.5 border border-brand-secondary/25 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold text-brand-dark/60">{t.riderInfo}</div>
                  <div className="text-sm font-bold text-brand-dark">{activeOrder.rider_name}</div>
                  <div className="text-xs text-brand-dark/70">{activeOrder.rider_phone}</div>
                </div>
                <a
                  href={`tel:${activeOrder.rider_phone}`}
                  className="px-3.5 py-2 rounded-xl bg-brand-accent text-white text-xs font-bold flex items-center gap-1.5 shadow-sm hover:brightness-105"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {lang === 'bn' ? 'কল' : 'Call'}
                </a>
              </div>

              {/* Items summary */}
              <div className="text-xs sm:text-sm text-brand-dark/80 space-y-1.5 border-t border-brand-sand pt-3">
                {activeOrder.items.map((it) => (
                  <div key={it.id} className="flex justify-between">
                    <span>
                      {it.quantity}× {lang === 'bn' ? it.product_name_bn : it.product_name_en} (
                      {lang === 'bn' ? it.variant_label_bn : it.variant_label_en})
                    </span>
                    <span className="font-bold">{formatBDT(it.line_total, lang)}</span>
                  </div>
                ))}
              </div>
            </section>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-brand-secondary/25 text-center text-sm text-brand-dark/65">
              {lang === 'bn'
                ? 'এই মুহূর্তে কোনো চলমান অর্ডার নেই।'
                : 'No active orders right now.'}
            </div>
          )}
        </div>

        {/* Past Orders */}
        <section className="lg:col-span-5 space-y-3">
          <h2 className="text-base sm:text-lg font-extrabold text-brand-dark">{t.pastOrders}</h2>
          {pastOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-4 border border-brand-secondary/25 shadow-soft space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-brand-primary">{order.order_number}</span>
                  <p className="text-xs text-brand-dark/60">
                    {new Date(order.created_at).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    order.status === 'delivered'
                      ? 'bg-brand-accent/15 text-brand-accent'
                      : 'bg-brand-sand text-brand-dark'
                  }`}
                >
                  {order.status === 'delivered' ? t.statusDelivered : order.status}
                </span>
              </div>

              <div className="text-xs text-brand-dark/80 space-y-1">
                {order.items.map((it) => (
                  <div key={it.id} className="flex justify-between">
                    <span>
                      {it.quantity}× {lang === 'bn' ? it.product_name_bn : it.product_name_en}
                    </span>
                    <span className="font-semibold">{formatBDT(it.line_total, lang)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-brand-sand flex items-center justify-between">
                <span className="font-extrabold text-sm text-brand-dark">
                  {t.total}: {formatBDT(order.total, lang)}
                </span>
                <button
                  type="button"
                  onClick={() => onQuickReorder(order)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-sand text-brand-primary text-xs font-bold hover:bg-brand-primary hover:text-white transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {t.reorderOneTap}
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
