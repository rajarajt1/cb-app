import { api } from './api';

function toQuery(params = {}) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value));
    }
  });
  const query = searchParams.toString();
  return query ? `?${query}` : '';
}

export const creatorService = {
  list: (params) => api.get(`/creators${toQuery(params)}`),
  getById: (id) => api.get(`/creators/${id}`),
  getMine: () => api.get('/creators/me/profile'),
  updateMine: (payload) => api.put('/creators/me/profile', payload),
};
