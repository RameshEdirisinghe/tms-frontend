import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = import.meta.env.VITE_API_URL
console.log(API_URL);


const api = axios.create({
    baseURL: API_URL,
    // baseURL: 'http://localhost:3000',
    // baseURL: 'https://api.tms.residue.technook.lk',
    withCredentials: true,
    timeout: 10000,
});

api.interceptors.request.use(
    (config) => {
        const token = Cookies.get('access_token');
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
            Cookies.remove('access_token');
            window.location.href = '/auth/login';
        }
        return Promise.reject(error);
    }
);

export default api;