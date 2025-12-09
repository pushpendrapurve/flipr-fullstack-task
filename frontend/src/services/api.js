import axios from 'axios';

// Create axios instance
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Projects API
export const fetchProjects = () => API.get('/projects');
export const createProject = (projectData) => API.post('/projects', projectData);

// Clients API
export const fetchClients = () => API.get('/clients');
export const createClient = (clientData) => API.post('/clients', clientData);

// Contact Form API
export const submitContact = (formData) => API.post('/contact', formData);

// Newsletter API
export const subscribeNewsletter = (email) => API.post('/subscribe', { email });

// Admin APIs
export const fetchContacts = () => API.get('/contact');
export const fetchSubscribers = () => API.get('/subscribe');

export default API;