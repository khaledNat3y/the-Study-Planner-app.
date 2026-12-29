
import axios from 'axios';
import { tokenStorage } from '../storage/tokenStorage';

const apiClient = axios.create({
  baseURL: 'https://web-production-2f6b.up.railway.app',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  async (config) => {
    const isAuthRequest =
      config.url?.includes('/auth/login') ||
      config.url?.includes('/auth/register');

    if (!isAuthRequest) {
      const token = await tokenStorage.getToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default apiClient;
