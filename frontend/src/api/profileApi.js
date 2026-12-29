import api from './axios';

const pick = (data) => data.profile ?? data.data ?? data;

export const getProfile = () => api.get('/profile').then((res) => pick(res.data));

export const updateProfile = (data) => api.put('/profile', data).then((res) => pick(res.data));
