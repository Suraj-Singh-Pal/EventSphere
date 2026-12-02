
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'
import {
  loginUser,
  registerUser,
  getCurrentUser,
} from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem('eventsphere_token')
  )

  const [user, setUser] = useState(null)
  const [loadingUser, setLoadingUser] = useState(Boolean(token))

  useEffect(() => {
    if (!token) {
      setUser(null)
      setLoadingUser(false)
      return
    }

    let isMounted = true

    const fetchUser = async () => {
      try {
        setLoadingUser(true)

        const response = await getCurrentUser()

        const currentUser =
          response.data?.data?.user ??
          response.data?.data ??
          response.data?.user ??
          response.data

        if (isMounted) {
          setUser(currentUser)
        }
      } catch (error) {
        if (isMounted) {
          localStorage.removeItem('eventsphere_token')
          setToken(null)
          setUser(null)
        }
      } finally {
        if (isMounted) {
          setLoadingUser(false)
        }
      }
    }

    fetchUser()

    return () => {
      isMounted = false
    }
  }, [token])

  const login = async (credentials) => {
    const response = await loginUser(credentials)

    const receivedToken = response.data.data.accessToken
    const loggedInUser = response.data.data.user

    if (!receivedToken) {
      throw new Error('Login response did not contain an access token.')
    }

    localStorage.setItem('eventsphere_token', receivedToken)
    setUser(loggedInUser ?? null)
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
    setUser(null)
  }

  const value = {
    token,
    user,
    loadingUser,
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
