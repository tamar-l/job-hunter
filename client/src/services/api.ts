import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Recruiters
export const getRecruiters = () => api.get('/recruiters').then(r => r.data);
export const getRecruiter = (id: number) => api.get(`/recruiters/${id}`).then(r => r.data);
export const createRecruiter = (data: any) => api.post('/recruiters', data).then(r => r.data);
export const updateRecruiter = (id: number, data: any) => api.put(`/recruiters/${id}`, data).then(r => r.data);
export const deleteRecruiter = (id: number) => api.delete(`/recruiters/${id}`);

// Applications
export const getApplications = () => api.get('/applications').then(r => r.data);
export const createApplication = (data: any) => api.post('/applications', data).then(r => r.data);
export const updateApplication = (id: number, data: any) => api.put(`/applications/${id}`, data).then(r => r.data);
export const deleteApplication = (id: number) => api.delete(`/applications/${id}`);
export const getDashboardStats = () => api.get('/applications/stats/dashboard').then(r => r.data);

// AI
export const analyzeResume = (formData: FormData) => api.post('/ai/analyze-resume', formData).then(r => r.data);
export const generateCoverLetter = (jobDescription: string) => api.post('/ai/cover-letter', { jobDescription }).then(r => r.data);
export const getInterviewPrep = (jobTitle: string, company: string, jobDescription?: string) =>
  api.post('/ai/interview-prep', { jobTitle, company, jobDescription }).then(r => r.data);
export const improveResume = (targetRole: string) => api.post('/ai/improve-resume', { targetRole }).then(r => r.data);
export const getProfile = () => api.get('/ai/profile').then(r => r.data);
export const updateProfile = (data: any) => api.put('/ai/profile', data).then(r => r.data);
