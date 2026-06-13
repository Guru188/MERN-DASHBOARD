import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks',
});

export const fetchTasks = (params = {}) => API.get('/', { params });
export const createTask = (data) => API.post('/', data);
export const updateTask = (id, data) => API.put(`/${id}`, data);
export const deleteTask = (id) => API.delete(`/${id}`);
