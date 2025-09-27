import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8085/api",
});

// Add request interceptor to include auth headers only for protected endpoints
API.interceptors.request.use((config) => {
  const username = localStorage.getItem('username');
  const password = localStorage.getItem('password');
  
  console.log('Axios interceptor - URL:', config.url, 'Method:', config.method);
  console.log('Axios interceptor - Username:', username, 'Password exists:', !!password);
  
  // Only add auth headers for endpoints that require authentication
  const protectedEndpoints = [
    '/product' // POST, PUT, DELETE operations
  ];
  
  const needsAuth = protectedEndpoints.some(endpoint => 
    config.url.includes(endpoint) && 
    (config.method === 'delete' || config.method === 'put' || config.method === 'post') // DELETE, PUT, and POST operations need auth
  );
  
  console.log('Axios interceptor - Needs auth:', needsAuth);
  
  if (needsAuth && username && password) {
    // Create basic auth header
    const auth = btoa(`${username}:${password}`);
    config.headers.Authorization = `Basic ${auth}`;
    console.log('Axios interceptor - Added auth header for:', config.url);
  }
  
  return config;
});

export default API;
