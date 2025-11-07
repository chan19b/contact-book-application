import api from './client';

export interface ContactDTO {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  orgId: string;
}

export const contactsApi = {
  list: (orgId?: string) =>
    api.get('/contacts', { params: { orgId } }),
  create: (dto: ContactDTO) =>
    api.post('/contacts', dto),
  update: (id: string, dto: Partial<ContactDTO>) =>
    api.put(`/contacts/${id}`, dto),
  remove: (id: string) =>
    api.delete(`/contacts/${id}`),
};
