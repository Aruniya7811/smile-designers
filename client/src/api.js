import axios from 'axios';

export const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const imageUrl = (path) => {
    if (!path) return '';
    if (path.startsWith('http')) {
        // Cloudinary: auto format (webp/avif) + auto quality = romba light ah load aagum
        return path.includes('res.cloudinary.com')
            ? path.replace('/upload/', '/upload/f_auto,q_auto/')
            : path;
    }
    return `${BASE_URL}${path}`;
};

const API = axios.create({
    baseURL: `${BASE_URL}/api`,
});

API.interceptors.request.use((config) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        const { token } = JSON.parse(userInfo);
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default API;