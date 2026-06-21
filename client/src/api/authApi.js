import api, { setAccessToken } from './axios.js';

export const authApi = {
  register: async (data) => {
    const res = await api.post('/auth/register', data);
    setAccessToken(res.data.data.accessToken);
    return res.data.data;
  },

  login: async (data) => {
    const res = await api.post('/auth/login', data);
    setAccessToken(res.data.data.accessToken);
    return res.data.data;
  },

  logout: async () => {
    await api.post('/auth/logout');
    setAccessToken(null);
  },

  getProfile: async () => {
    const res = await api.get('/auth/me');
    return res.data.data;
  },
};
