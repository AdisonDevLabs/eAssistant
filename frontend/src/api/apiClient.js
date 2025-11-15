import axios from 'axios';

// The URL of our backend
// When we deploy, we'll change this to the live URL
const API_BASE_URL = 'http://localhost:5001/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// We can add interceptors here for handling global errors,
// or for adding auth tokens in the future.

export default apiClient;