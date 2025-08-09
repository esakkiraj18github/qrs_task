import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Home() {
  const { isAuthenticated } = useAuth()
  return <Navigate to={isAuthenticated ? '/todos' : '/login'} replace />
} 