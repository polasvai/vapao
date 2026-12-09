import React, { useState } from 'react';
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowLeft } from 'lucide-react';
import { api } from '../api/client';
import { T } from '../i18n/translations';

export function AdminLogin({ lang, onSuccess, onCancel }) {
  const t = T[lang];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.adminLogin(email, password);
      onSuccess();
    } catch (err) {
      setError(
        lang === 'bn'
          ? err.message_bn || 'ভুল ইউজার আইডি বা পাসওয়ার্ড'
          : err.message || 'Invalid User ID or Password'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-8 sm:py-12">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-secondary/30 shadow-card space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-brand-dark">
                {lang === 'bn' ? 'অ্যাডমিন লগইন' : 'Admin Login'}
              </h1>
              <p className="text-xs text-brand-dark/65">
                {lang === 'bn'
                  ? 'ভাপাও ড্যাশবোর্ডে প্রবেশ করতে লগইন করুন'
                  : 'Sign in to access Vapao Admin Dashboard'}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-brand-dark/80 mb-1.5">
              {lang === 'bn' ? 'ইউজার আইডি (ইমেইল)' : 'User ID (Email)'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-brand-dark/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@vapao.vercel.app"
                className="w-full pl-10 pr-4 py-3 rounded-2xl border border-brand-secondary/35 bg-brand-cream/40 text-sm text-brand-dark focus:outline-none focus:border-brand-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-dark/80 mb-1.5">
              {lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-brand-dark/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-11 py-3 rounded-2xl border border-brand-secondary/35 bg-brand-cream/40 text-sm text-brand-dark focus:outline-none focus:border-brand-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-brand-dark/55 hover:text-brand-dark"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-brand-primary text-white font-extrabold text-sm shadow-md hover:bg-brand-primary-dark transition-all disabled:opacity-60"
          >
            {loading
              ? lang === 'bn'
                ? 'যাচাই হচ্ছে...'
                : 'Signing in...'
              : lang === 'bn'
              ? 'লগইন করুন'
              : 'Sign In'}
          </button>
        </form>

        <button
          type="button"
          onClick={onCancel}
          className="w-full py-2.5 rounded-xl border border-brand-secondary/30 text-xs font-bold text-brand-dark/75 hover:text-brand-dark hover:bg-brand-cream flex items-center justify-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {t.backToShop}
        </button>
      </div>
    </div>
  );
}
