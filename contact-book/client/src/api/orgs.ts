import api from './client';

export const orgsApi = {
  list: () => api.get('/orgs'),
  create: (name: string) => api.post('/orgs', { name }),
  remove: (id: string) => api.delete(`/orgs/${id}`),
};
