import api from './axios';

const pickDraft = (data) => data.draft ?? data.data ?? data;

export const getDrafts = (params = {}) =>
  api.get('/drafts', { params }).then((res) => res.data.drafts ?? res.data.data ?? []);

export const getDraftSummary = () => api.get('/drafts/summary').then((res) => res.data);

export const getDraft = (id) => api.get(`/drafts/${id}`).then((res) => pickDraft(res.data));

export const createDraft = (data) => api.post('/drafts', data).then((res) => pickDraft(res.data));

export const deleteDraft = (id) => api.delete(`/drafts/${id}`).then((res) => res.data);

export const deleteAllDrafts = () => api.delete('/drafts').then((res) => res.data);
