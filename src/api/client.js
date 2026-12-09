const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || data.message_en || 'Request failed');
  }
  return data;
}

export const api = {
  getProducts: () => request('/products'),
  validatePromo: (code, subtotal) =>
    request('/promos/validate', {
      method: 'POST',
      body: JSON.stringify({ code, subtotal }),
    }),
  getAddresses: () => request('/addresses'),
  createAddress: (payload) =>
    request('/addresses', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getOrders: () => request('/orders'),
  createOrder: (payload) =>
    request('/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateOrderStatus: (orderId, status) =>
    request(`/admin/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  updateVariantStock: (variantId, stock_qty) =>
    request(`/admin/variants/${variantId}/stock`, {
      method: 'PATCH',
      body: JSON.stringify({ stock_qty }),
    }),
};
