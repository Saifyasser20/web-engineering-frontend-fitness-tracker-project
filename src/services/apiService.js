import axios from 'axios';

const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// localStorage helpers for auth state
export const userStorage = {
  store: (userData) => localStorage.setItem('fitnessUser', JSON.stringify(userData)),
  get: () => {
    try {
      return JSON.parse(localStorage.getItem('fitnessUser'));
    } catch {
      return null;
    }
  },
  clear: () => localStorage.removeItem('fitnessUser'),
};

// Auth endpoints
export const authService = {
  athleteSignup: async (data) => {
    const response = await apiClient.post('/auth/signup/athlete', data);
    return response.data;
  },

  coachSignup: async (data) => {
    const response = await apiClient.post('/auth/signup/coach', data);
    return response.data;
  },

  login: async (credentials) => {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  },

  logout: async () => {
    const response = await apiClient.post('/auth/logout');
    return response.data;
  },
};

// WOD endpoints
export const wodService = {
  getAllWODs: async () => {
    const response = await apiClient.get('/wods');
    return response.data;
  },

  getWODById: async (id) => {
    const response = await apiClient.get(`/wods/${id}`);
    return response.data;
  },

  createWOD: async (data) => {
    const response = await apiClient.post('/wods', data);
    return response.data;
  },

  updateWOD: async (id, data) => {
    const response = await apiClient.put(`/wods/${id}`, data);
    return response.data;
  },

  deleteWOD: async (id) => {
    const response = await apiClient.delete(`/wods/${id}`);
    return response.data;
  },
};

// Assignment endpoints
export const assignmentService = {
  getAthleteAssignments: async (athleteId) => {
    const response = await apiClient.get(`/assignments/athlete/${athleteId}`);
    return response.data;
  },

  createAssignment: async (data) => {
    const response = await apiClient.post('/assignments', data);
    return response.data;
  },

  updateAssignment: async (id, data) => {
    const response = await apiClient.put(`/assignments/${id}`, data);
    return response.data;
  },
};

// Athlete endpoints
export const athleteService = {
  getAllAthletes: async () => {
    const response = await apiClient.get('/athletes');
    return response.data;
  },

  getAthleteById: async (id) => {
    const response = await apiClient.get(`/athletes/${id}`);
    return response.data;
  },
};

// Coach dashboard
export const dashboardService = {
  getCoachDashboard: async () => {
    const response = await apiClient.get('/dashboard/coach');
    return response.data;
  },
};

export default apiClient;
