import { fallbackApi } from '../data/fallbackData';

const API_BASE = '/api';
const ADMIN_TOKEN_KEY = 'vapao_admin_token';

export function getAdminToken() {
  try {
    return localStorage.getItem(ADMIN_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token) {
  try {
    if (token) localStorage.setItem(ADMIN_TOKEN_KEY, token);
    else localStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

async function request(path, options = {}, fallbackFn) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      if (fallbackFn) return fallbackFn();
      throw new Error('Backend API unavailable');
    }
    const data = await res.json();
    if (!res.ok) {
      const err = new Error(data.message_en || data.error || 'Request failed');
      err.status = res.status;
      err.message_bn = data.message_bn;
      throw err;
    }
    return data;
  } catch (err) {
    if (fallbackFn && (err.name === 'TypeError' || err.message === 'Backend API unavailable')) {
      return fallbackFn();
    }
    throw err;
  }
}

function adminHeaders() {
  const token = getAdminToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = {
  getProducts: () => request('/products', {}, () => fallbackApi.getProducts()),
  validatePromo: (code, subtotal) =>
    request(
      '/promos/validate',
      { method: 'POST', body: JSON.stringify({ code, subtotal }) },
      () => fallbackApi.validatePromo(code, subtotal)
    ),
  getAddresses: () => request('/addresses', {}, () => fallbackApi.getAddresses()),
  createAddress: (payload) =>
    request(
      '/addresses',
      { method: 'POST', body: JSON.stringify(payload) },
      () => fallbackApi.createAddress(payload)
    ),
  getOrders: () => request('/orders', {}, () => fallbackApi.getOrders()),
  createOrder: (payload) =>
    request(
      '/orders',
      { method: 'POST', body: JSON.stringify(payload) },
      () => fallbackApi.createOrder(payload)
    ),
  adminLogin: async (email, password) => {
    const res = await request(
      '/admin/login',
      { method: 'POST', body: JSON.stringify({ email, password }) },
      () => fallbackApi.adminLogin(email, password)
    );
    setAdminToken(res.token);
    return res;
  },
  adminVerify: async () => {
    const token = getAdminToken();
    if (!token) return { authenticated: false };
    try {
      return await request('/admin/me', { headers: adminHeaders() }, () => ({
        authenticated: token === 'v0-fallback-admin-token',
      }));
    } catch {
      setAdminToken('');
      return { authenticated: false };
    }
  },
  adminLogout: () => {
    setAdminToken('');
  },
  updateOrderStatus: (orderId, status) =>
    request(
      `/admin/orders/${orderId}/status`,
      { method: 'PATCH', headers: adminHeaders(), body: JSON.stringify({ status }) },
      () => fallbackApi.updateOrderStatus(orderId, status)
    ),
  updateVariantStock: (variantId, stock_qty) =>
    request(
      `/admin/variants/${variantId}/stock`,
      { method: 'PATCH', headers: adminHeaders(), body: JSON.stringify({ stock_qty }) },
      () => fallbackApi.updateVariantStock(variantId, stock_qty)
    ),
};
