import { useDispatch, useSelector } from 'react-redux'
import { logout as logoutAction, loginThunk, registerThunk } from '../store/authSlice'
import { isTokenExpired } from '../utils/token'

export function useAuth() {
  const dispatch = useDispatch()
  const { token, user, loading, error } = useSelector((s) => s.auth)
  const isAuthenticated = Boolean(token) && !isTokenExpired(token)

  const logout = () => dispatch(logoutAction())
  const login = (creds) => dispatch(loginThunk(creds))
  const register = (info) => dispatch(registerThunk(info))

  return {
    token,
    user,
    loading,
    error,
    isAuthenticated,
    logout,
    login,
    register,
  }
} 