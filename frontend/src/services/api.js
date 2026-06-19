import axios from 'axios';

// Base URL for the Express API
const API_BASE_URL = 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

export const getTasks = async () => {
  try {
    const response = await apiClient.get('/tasks');
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const createTask = async (taskData) => {
  try {
    const response = await apiClient.post('/tasks', taskData);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const updateTaskStatus = async (id, status) => {
  try {
    const response = await apiClient.put(`/tasks/${id}`, { status });
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const deleteTask = async (id) => {
  try {
    const response = await apiClient.delete(`/tasks/${id}`);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

// Common error handler helper
const handleApiError = (error) => {
  if (error.response) {
    // Server responded with non-2xx status
    console.error('API Error Response:', error.response.data);
    return new Error(error.response.data.error || 'Server error occurred.');
  } else if (error.request) {
    // Request was made but no response received
    console.error('API No Response:', error.request);
    return new Error('Unable to connect to the server. Please check if the backend is running.');
  } else {
    // Something else triggered the error
    console.error('API Setup Error:', error.message);
    return new Error('An unexpected error occurred.');
  }
};
