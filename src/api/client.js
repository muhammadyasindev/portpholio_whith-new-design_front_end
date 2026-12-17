import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const apiBaseUrl = configuredApiUrl
  ? configuredApiUrl.replace(/\/+$/, '').replace(/(?:\/api)+$/, '')
  : '';

const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  if (import.meta.env.PROD && !configuredApiUrl) {
    return Promise.reject(new Error('VITE_API_URL is not configured. Set it to the HTTPS origin of the Render API service.'));
  }
  return config;
});

export const resolveAssetUrl = (url) => {
  if (typeof url !== 'string' || !url) {
    return url;
  }

  if (url.startsWith('/uploads/')) {
    return `${api.defaults.baseURL}${url}`;
  }

  if (
    url.startsWith('https://res.cloudinary.com/') &&
    url.includes('/image/upload/') &&
    !url.includes('/f_auto,q_auto/')
  ) {
    return url.replace('/image/upload/', '/image/upload/f_auto,q_auto/');
  }

  return url;
};

export const getApiErrorMessage = (error, fallback) =>
  error.response?.data?.message || error.message || fallback;

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const url = error.config?.url || '';
      const isAuthEndpoint = ['/auth/login', '/auth/logout', '/auth/me'].some((path) => url.includes(path));
      if (!isAuthEndpoint && window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        window.dispatchEvent(new Event('portfolio:auth-expired'));
      }
    }
    return Promise.reject(error);
  }
);

export default api;
