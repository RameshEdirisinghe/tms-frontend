import axios from 'axios';
import Cookies from 'js-cookie'; 

const api = axios.create({
  baseURL: 'http://localhost:3000',
  withCredentials: true, 
  timeout: 10000,
});

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('access_token');
    console.log('Token:', token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('Unauthorized access - redirecting to login');
      Cookies.remove('access_token');
      // window.location.href = '/auth/login'; 
    }
    return Promise.reject(error);
  }
);

export default api;