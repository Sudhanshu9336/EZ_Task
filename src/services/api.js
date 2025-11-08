import axios from 'axios';

const API_BASE_URL = 'https://vernanbackend.ezlab.in/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const contactAPI = {
  submitForm: async (formData) => {
    try {
      const response = await api.post('/contact-us/', formData);
      return response;
    } catch (error) {
      throw error;
    }
  },
};
