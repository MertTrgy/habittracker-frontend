import { api } from './client';

export const habitsApi = {
  list: () => api.get('/api/habits'),
  get: (id) => api.get(`/api/habits/${id}`),
  create: (data) => api.post('/api/habits', data),
  delete: (id) => api.delete(`/api/habits/${id}`),

  getLogs: (habitId, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return api.get(`/api/habits/${habitId}/logs${qs ? `?${qs}` : ''}`);
  },
  upsertLog: (habitId, data) => api.post(`/api/habits/${habitId}/logs`, data),
  getSummary: (habitId) => api.get(`/api/habits/${habitId}/summary`),
};
