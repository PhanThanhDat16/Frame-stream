// API utilities
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

export const get = (endpoint, options = {}) => apiCall(endpoint, { method: 'GET', ...options });

export const post = (endpoint, data = {}, options = {}) =>
  apiCall(endpoint, { method: 'POST', body: JSON.stringify(data), ...options });

export const put = (endpoint, data = {}, options = {}) =>
  apiCall(endpoint, { method: 'PUT', body: JSON.stringify(data), ...options });

export const del = (endpoint, options = {}) => apiCall(endpoint, { method: 'DELETE', ...options });
