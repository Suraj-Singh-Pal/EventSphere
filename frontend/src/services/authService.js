
import api from './api'

export const registerUser = (userData) => {
  return api.post('/v1/users/register', userData)
}

export const loginUser = (credentials) => {
  return api.post('/v1/auth/login', credentials)
}

export const getCurrentUser = () => {
  return api.get('/v1/auth/me')
}
