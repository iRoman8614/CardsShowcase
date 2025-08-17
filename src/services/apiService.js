import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

export const fetchQuotes = async (limit = 10, skip = 0) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/quotes`, {
            params: { limit, skip }
        });
        return {
            items: response.data.quotes,
            total: response.data.total
        };
    } catch (error) {
        console.error('Error fetching quotes:', error);
        throw error;
    }
};

export const fetchTodos = async (limit = 10, skip = 0) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/todos`, {
            params: { limit, skip }
        });
        return {
            items: response.data.todos,
            total: response.data.total
        };
    } catch (error) {
        console.error('Error fetching todos:', error);
        throw error;
    }
};