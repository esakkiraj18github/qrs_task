import apiClient from './apiClient'

export async function login({ email, password }) {
  const { data } = await apiClient.post('/auth/login', { email, password })
  return data
}

export async function register({ name, email, password, phone }) {
  const { data } = await apiClient.post('/auth/register', { name, email, password, phone })
  return data
}

export async function getProfile() {
  const { data } = await apiClient.get('/auth/profile')
  return data
} 