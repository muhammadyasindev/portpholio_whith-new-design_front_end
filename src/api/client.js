import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const apiBaseUrl = import.meta.env.PROD
  ? ''
  : configuredApiUrl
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
    const error = new Error('Frontend API configuration is missing. Set VITE_API_URL to "/" for the Vercel API proxy.');
    error.code = 'API_CONFIG_MISSING';
    return Promise.reject(error);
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

export const getApiFailureMessage = (error) => {
  if (error?.code === 'API_CONFIG_MISSING') {
    return error.message;
  }

  if (!error?.response) {
    if (error?.code === 'ERR_NETWORK' || error?.request) {
      return 'Unable to reach the portfolio API. Check your network, CORS configuration, and Render service availability.';
    }
    return error?.message || 'Unable to connect to the portfolio API.';
  }

  const status = error.response.status;
  const backendMessage = error.response.data?.message;
  return backendMessage
    ? `Portfolio API returned HTTP ${status}: ${backendMessage}`
    : `Portfolio API returned HTTP ${status}.`;
};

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
