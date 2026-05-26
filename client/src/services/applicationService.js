import { api } from './api';

export const applicationService = {
  apply: (payload) => api.post('/applications', payload),
  mine: () => api.get('/applications/mine'),
};
