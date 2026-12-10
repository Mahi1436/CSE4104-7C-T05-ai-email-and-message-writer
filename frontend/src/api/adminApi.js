import api from './axios';

export const getAdminStats = (range) =>
  api.get('/admin/stats', { params: { range } }).then((res) => res.data.stats ?? res.data.data ?? res.data);

export const getAdminUsers = (search) =>
  api
    .get('/admin/users', { params: search ? { search } : {} })
    .then((res) => res.data.users ?? res.data.data ?? []);

export const updateUserStatus = (id, status) =>
  api.patch(`/admin/users/${id}/status`, { status }).then((res) => res.data);

export const deleteUser = (id) => api.delete(`/admin/users/${id}`).then((res) => res.data);
