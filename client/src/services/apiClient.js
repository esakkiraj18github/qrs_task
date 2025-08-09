import axios from 'axios'
import { storage } from '../utils/storage'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

const apiClient = axios.create({ baseURL })

apiClient.interceptors.request.use((config) => {
  const token = storage.get('auth_token')
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default apiClient 