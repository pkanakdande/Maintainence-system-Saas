import axios from 'axios';

const api = axios.create({
    baseURL: 'http://10.203.74.78:5000/api',
});

export default api;