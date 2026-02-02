import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const chatWithBot = async (message, history = [], session_id = "default") => {
    try {
        const response = await api.post('/chat', { message, history, session_id });
        return response.data;
    } catch (error) {
        console.error("Error chatting with bot:", error);
        throw error;
    }
};

export default api;
