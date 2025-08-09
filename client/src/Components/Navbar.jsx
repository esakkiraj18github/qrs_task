import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const displayName = user?.name || 'ESAKKIRAJ'

  return (
    <nav className="backdrop-blur bg-white/80 sticky top-0 z-10 border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="text-lg font-semibold tracking-tight">{displayName}</div>
        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <button onClick={handleLogout} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-red-600 text-white hover:bg-red-700">
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">
                Login
              </Link>
              <Link to="/register" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-pink-600 text-white hover:bg-pink-700">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
} 