import api from './axios.js';

export const homeApi = {
  getHomeData: async () => {
    const res = await api.get('/home');
    return res.data.data;
  },
};
