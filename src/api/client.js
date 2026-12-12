import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

if (import.meta.env.PROD && !configuredApiUrl) {
  throw new Error('VITE_API_URL must be configured for the production frontend.');
}

const api = axios.create({
  baseURL: configuredApiUrl ? configuredApiUrl.replace(/\/+$/, '') : '',
  headers: {
    'Content-Type': 'application/json'
  }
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

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('portfolio_admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const isLoginRequest = error.config && error.config.url && error.config.url.includes('/auth/login');
      if (!isLoginRequest && window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        localStorage.removeItem('portfolio_admin_token');
        localStorage.removeItem('portfolio_admin_user');
      }
    }
    return Promise.reject(error);
  }
);

export default api;
