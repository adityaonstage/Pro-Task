import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);

// Projects
export const getProjects = (token) => API.get('/projects', { headers: { Authorization: `Bearer ${token}` } });
export const createProject = (data, token) => API.post('/projects', data, { headers: { Authorization: `Bearer ${token}` } });
export const getProjectById = (id, token) => API.get(`/projects/${id}`, { headers: { Authorization: `Bearer ${token}` } });
export const updateProject = (id, data, token) => API.put(`/projects/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });
export const deleteProject = (id, token) => API.delete(`/projects/${id}`, { headers: { Authorization: `Bearer ${token}` } });
export const addMember = (id, data, token) => API.post(`/projects/${id}/members`, data, { headers: { Authorization: `Bearer ${token}` } });
export const removeMember = (id, data, token) => API.delete(`/projects/${id}/members`, { headers: { Authorization: `Bearer ${token}` }, data });

// Tasks
export const createTask = (projectId, data, token) => API.post(`/tasks/${projectId}`, data, { headers: { Authorization: `Bearer ${token}` } });
export const getTasks = (projectId, token) => API.get(`/tasks/${projectId}`, { headers: { Authorization: `Bearer ${token}` } });
export const updateTask = (id, data, token) => API.put(`/tasks/update/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });
export const updateTaskStatus = (id, data, token) => API.patch(`/tasks/status/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });
export const deleteTask = (id, token) => API.delete(`/tasks/${id}`, { headers: { Authorization: `Bearer ${token}` } });
