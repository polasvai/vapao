import React from 'react';
import {
  MapPin,
  ChevronDown,
  ShieldCheck,
  Globe,
  Home,
  Grid2X2,
  PackageCheck,
  User,
  ShoppingBag,
} from 'lucide-react';
import { T, formatBDT, formatCount } from '../i18n/translations';

export function TopBar({
  lang,
  onToggleLang,
  selectedAddress,
  onOpenLocationPicker,
  isAdminMode,
  onToggleAdmin,
  activeTab,
  onChangeTab,
  cartCount,
  cartSubtotal,
  activeOrderCount,
}) {
  const t = T[lang];

  const navItems = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'categories', label: t.navCategories, icon: Grid2X2 },
    { id: 'orders', label: t.navOrders, icon: PackageCheck, badge: activeOrderCount },
    { id: 'profile', label: t.navProfile, icon: User },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-brand-secondary/20 shadow-soft">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        {/* Brand Logo + Location */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (isAdminMode) onToggleAdmin();
              onChangeTab('home');
            }}
            className="flex items-center gap-2.5 shrink-0 text-left group"
          >
            <img
              src="/logo.jpeg"
              alt="Vapao Logo"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-brand-secondary shadow-sm group-hover:scale-105 transition-transform"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base sm:text-lg leading-none text-brand-primary tracking-tight">
                  {t.appName}
                </span>
                <span className="text-[11px] font-bold px-1.5 py-0.5 rounded-full bg-brand-sand text-brand-dark/80 hidden sm:inline">
                  VAPAO
                </span>
              </div>
              <span className="text-[11px] text-brand-dark/60 hidden lg:block leading-tight mt-0.5">
                {t.appTagline}
              </span>
            </div>
          </button>

          <div className="h-6 w-px bg-brand-secondary/25 hidden sm:block" />

          <button
            type="button"
            onClick={onOpenLocationPicker}
            className="flex items-center gap-1.5 text-xs text-brand-dark/85 hover:text-brand-primary bg-brand-cream/70 hover:bg-brand-sand/70 px-2.5 py-1.5 rounded-full border border-brand-secondary/25 transition-colors max-w-[165px] sm:max-w-[230px]"
          >
            <MapPin className="w-3.5 h-3.5 text-brand-primary shrink-0" />
            <span className="truncate font-semibold">
              {selectedAddress
                ? `${lang === 'bn' ? selectedAddress.label_bn : selectedAddress.label_en} • ${selectedAddress.area}`
                : 'Dhanmondi 27, Dhaka'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-70" />
          </button>
        </div>

        {/* Desktop Center Navigation */}
        {!isAdminMode && (
          <nav aria-label="Desktop Navigation" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeTab(item.id)}
                  className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs lg:text-sm font-bold transition-all ${
                    active
                      ? 'bg-brand-primary/10 text-brand-primary'
                      : 'text-brand-dark/75 hover:text-brand-dark hover:bg-brand-cream'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge > 0 && (
                    <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-brand-accent text-white text-[10px] font-bold inline-flex items-center justify-center">
                      {formatCount(item.badge, lang)}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        )}

        {/* Right Controls: Desktop Cart Button + Language Switch + Admin Switch */}
        <div className="flex items-center gap-2 shrink-0">
          {!isAdminMode && (
            <button
              type="button"
              onClick={() => onChangeTab('cart')}
              className={`hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-extrabold transition-all shadow-sm ${
                activeTab === 'cart'
                  ? 'bg-brand-primary-dark text-white ring-2 ring-brand-primary/30'
                  : 'bg-brand-primary text-white hover:bg-brand-primary-dark'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t.navCart}</span>
              <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[11px]">
                {formatCount(cartCount, lang)}
              </span>
              {cartSubtotal > 0 && (
                <span className="hidden lg:inline border-l border-white/30 pl-2">
                  {formatBDT(cartSubtotal, lang)}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="flex items-center gap-1 rounded-full border border-brand-secondary/40 bg-brand-cream px-2.5 py-1.5 text-xs font-semibold text-brand-dark hover:border-brand-primary transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-brand-primary" />
            <span className={lang === 'bn' ? 'text-brand-primary font-bold' : 'opacity-60'}>বাংলা</span>
            <span className="opacity-30">|</span>
            <span className={lang === 'en' ? 'text-brand-primary font-bold' : 'opacity-60'}>EN</span>
          </button>

          <button
            type="button"
            onClick={onToggleAdmin}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
              isAdminMode
                ? 'bg-brand-dark text-white shadow-sm'
                : 'bg-brand-sand text-brand-dark hover:bg-brand-secondary/30'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isAdminMode ? t.backToShop : t.adminPanel}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
