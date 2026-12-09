import { fallbackApi } from '../data/fallbackData';

const API_BASE = '/api';

async function request(path, options = {}, fallbackFn) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      // Static-only hosting (e.g. v0 preview without serverless backend)
      if (fallbackFn) return fallbackFn();
      throw new Error('Backend API unavailable');
    }
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || data.message_en || 'Request failed');
    }
    return data;
  } catch (err) {
    if (fallbackFn && (err.name === 'TypeError' || err.message === 'Backend API unavailable')) {
      return fallbackFn();
    }
    throw err;
  }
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
  updateOrderStatus: (orderId, status) =>
    request(
      `/admin/orders/${orderId}/status`,
      { method: 'PATCH', body: JSON.stringify({ status }) },
      () => fallbackApi.updateOrderStatus(orderId, status)
    ),
  updateVariantStock: (variantId, stock_qty) =>
    request(
      `/admin/variants/${variantId}/stock`,
      { method: 'PATCH', body: JSON.stringify({ stock_qty }) },
      () => fallbackApi.updateVariantStock(variantId, stock_qty)
    ),
};
