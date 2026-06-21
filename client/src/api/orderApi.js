import api from './axios.js';

export const orderApi = {
  createOrder: async (data) => {
    const res = await api.post('/orders', data);
    return res.data.data;
  },

  getOrders: async (params = {}) => {
    const res = await api.get('/orders', { params });
    return res.data.data;
  },

  getOrder: async (orderId) => {
    const res = await api.get(`/orders/${orderId}`);
    return res.data.data;
  },
};
