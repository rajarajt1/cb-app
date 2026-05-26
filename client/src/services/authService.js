import { api } from './api';

export const authService = {
  login: (payload) => api.post('/auth/login', payload),
  signup: (payload) => api.post('/auth/signup', payload),
  me: () => api.get('/auth/me'),
  forgotPassword: async () => ({ message: 'Forgot password is coming in phase 2.' }),
};
