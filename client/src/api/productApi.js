import api from './axios.js';

export const productApi = {
  getProducts: async (params = {}) => {
    const res = await api.get('/products', { params });
    return res.data.data;
  },

  getProduct: async (slug) => {
    const res = await api.get(`/products/${slug}`);
    return res.data.data;
  },

  getCategories: async () => {
    const res = await api.get('/products/categories');
    return res.data.data;
  },
};
