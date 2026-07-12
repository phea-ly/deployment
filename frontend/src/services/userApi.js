// services/userApi.js — Axios API client
// All HTTP calls to the backend live here.
// The Pinia store calls these functions — no axios code anywhere else.

import axios from 'axios'

// Create an axios instance pre-configured with the base URL from .env
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // e.g. http://localhost:3000/api
  timeout: 10000, // Fail requests that take longer than 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
})

// ─── Response Interceptor ─────────────────────────────────────────────────────
// Intercept every response. On error, extract a clean message before throwing.
api.interceptors.response.use(
  (response) => response,  // Success: just pass it through
  (error) => {
    // Try to get the server's error message, fall back to a generic one
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred'
    return Promise.reject(new Error(message))
  }
)

// ─── API Functions ────────────────────────────────────────────────────────────

export const userApi = {

  // GET /api/users?search=alice&page=1&limit=10
  getAll(params = {}) {
    return api.get('/users', { params })
  },

  // GET /api/users/:id
  getById(id) {
    return api.get(`/users/${id}`)
  },

  // POST /api/users  — body: { name, email, role }
  create(userData) {
    return api.post('/users', userData)
  },

  // PUT /api/users/:id  — body: { name, email, role }
  update(id, userData) {
    return api.put(`/users/${id}`, userData)
  },

  // DELETE /api/users/:id
  remove(id) {
    return api.delete(`/users/${id}`)
  },
}
