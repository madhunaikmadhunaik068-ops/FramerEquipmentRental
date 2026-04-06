import axios from 'axios'

const API = axios.create({ baseURL: '/api' })

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const register = (data) => API.post('/auth/register', data)
export const login = (data) => API.post('/auth/login', data)

export const getAllEquipment = () => API.get('/equipment')
export const addEquipment = (data) => API.post('/equipment', data)
export const deleteEquipment = (id) => API.delete(`/equipment/${id}`)

export const getAllRentals = () => API.get('/rentals')
export const createRental = (data) => API.post('/rentals', data)
export const returnRental = (id) => API.put(`/rentals/${id}/return`)
