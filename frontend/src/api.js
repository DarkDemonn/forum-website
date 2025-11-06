import axios from 'axios'

// Production backend base (updateable)
export const API_BASE = "https://forumx-backend.onrender.com";

const API = axios.create({ 
  baseURL: `${API_BASE}/api`,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add a request interceptor
API.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
}, error => {
  console.error('Request error:', error)
  return Promise.reject(error)
})

// Add a response interceptor
API.interceptors.response.use(
  response => response,
  error => {
    if (error.message === 'Network Error') {
      console.error('Network Error - Make sure the backend server is running on port 5000')
    }
    return Promise.reject(error)
  }
)

export default API
