import { api } from './api';

export const messageService = {
  list: () => api.get('/messages'),
  send: (payload) => api.post('/messages', payload),
};
