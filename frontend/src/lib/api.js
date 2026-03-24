import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// ── Contacts ─────────────────────────────────────────────────────────────────

/** Fetch all contacts */
export const getContacts = () => api.get('/contacts').then((r) => r.data);

/** Create a new contact */
export const createContact = (data) => api.post('/contacts', data).then((r) => r.data);

/** Update an existing contact by id */
export const updateContact = (id, data) => api.put(`/contacts/${id}`, data).then((r) => r.data);

/** Delete a contact by id */
export const deleteContact = (id) => api.delete(`/contacts/${id}`);

export default api;
