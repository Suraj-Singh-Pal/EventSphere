
import { createContext, useContext, useState } from 'react'
import { loginUser, registerUser } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem('eventsphere_token')
  )

  const login = async (credentials) => {
    const response = await loginUser(credentials)
    const receivedToken = response.data.data.accessToken

    localStorage.setItem('eventsphere_token', receivedToken)
    setToken(receivedToken)

    return response.data
  }

  const register = async (userData) => {
    const response = await registerUser(userData)
    return response.data
  }

  const logout = () => {
    localStorage.removeItem('eventsphere_token')
    setToken(null)
  }

  const value = {
    token,
    isAuthenticated: Boolean(token),
    login,
    register,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
