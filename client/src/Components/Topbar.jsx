import Button from './ui/Button'
import { useAuth } from '../hooks/useAuth'
import { UserCircle } from 'lucide-react' // account icon

export default function Topbar({ title = 'Tasks', onQuickAdd }) {
  const { user, logout } = useAuth()
  return (
    <div className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b">
      <div className="mx-auto max-w-6xl p-3 flex items-center justify-between">
        <h1 className="text-xl font-semibold">{title}</h1>
        <div className="flex items-center gap-3">
          
          {/* User info with icon */}
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-700 bg-gray-50 px-3 py-2 rounded-lg shadow-sm border">
            <UserCircle size={28} className="text-gray-500" />
            <div className="leading-tight">
              <p className="font-medium truncate">{user?.name || ''}</p>
              <p className="text-xs text-gray-500 truncate">{user?.email || ''}</p>
            </div>
          </div>

          <Button variant="secondary" onClick={onQuickAdd}>Quick Add</Button>
          <Button variant="danger" onClick={logout}>Logout</Button>
        </div>
      </div>
    </div>
  )
}
