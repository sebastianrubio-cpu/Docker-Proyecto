import axios from 'axios';

const resolveBaseURL = () => {
    const hostname = window.location.hostname;
    return `http://${hostname}:8000/api`;
};

const api = axios.create({
    baseURL: resolveBaseURL(),
    headers: {
        'Content-Type': 'application/json',
    }
});

export default api;