import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
})

// ─── CONTACT ───────────────────────────────────────
export const submitContactForm = (data) => API.post('/contact', data)

// ─── PROJECTS ──────────────────────────────────────
export const getAllProjects  = ()   => API.get('/projects')
export const getProjectById = (id) => API.get(`/projects/${id}`)

// ─── SERVICES ──────────────────────────────────────
export const getAllServices = () => API.get('/services')

// ─── TEAM ──────────────────────────────────────────
export const getAllTeam = () => API.get('/team')

export default API