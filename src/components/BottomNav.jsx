import React from 'react';
import { Home, Grid2X2, ShoppingBag, PackageCheck, User } from 'lucide-react';
import { T, formatCount } from '../i18n/translations';

export function BottomNav({ activeTab, onChangeTab, cartCount, activeOrderCount, lang }) {
  const t = T[lang];

  const tabs = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'categories', label: t.navCategories, icon: Grid2X2 },
    { id: 'cart', label: t.navCart, icon: ShoppingBag, badge: cartCount },
    { id: 'orders', label: t.navOrders, icon: PackageCheck, badge: activeOrderCount, badgeColor: 'bg-brand-accent' },
    { id: 'profile', label: t.navProfile, icon: User },
  ];

  return (
    <nav
      aria-label="Bottom Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-brand-secondary/20 shadow-[0_-4px_20px_rgba(62,31,13,0.06)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-3xl mx-auto grid grid-cols-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`relative flex flex-col items-center justify-center py-2.5 gap-0.5 transition-colors ${
                active ? 'text-brand-primary' : 'text-brand-dark/60 hover:text-brand-dark'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${active ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'}`} />
                {tab.badge > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full ${
                      tab.badgeColor || 'bg-brand-primary'
                    } text-white text-[10px] font-bold flex items-center justify-center shadow-sm`}
                  >
                    {formatCount(tab.badge, lang)}
                  </span>
                )}
              </div>
              <span className={`text-[11px] leading-tight ${active ? 'font-bold' : 'font-medium'}`}>
                {tab.label}
              </span>
              {active && (
                <span className="absolute top-0 w-8 h-0.5 rounded-full bg-brand-primary" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
