import { useEffect, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { LayoutGrid, PlusSquare, ListChecks, Activity } from 'lucide-react'

export default function Sidebar({ active, onChange }) {
  const { user } = useAuth()
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const menu = [
    { key: 'overview', label: 'Overview', icon: LayoutGrid },
    { key: 'add', label: 'Add Task', icon: PlusSquare },
    { key: 'tasks', label: 'Tasks', icon: ListChecks },
    { key: 'activity', label: 'Activity', icon: Activity },
  ]

  return (
    <aside className="hidden md:flex md:flex-col w-72 glass rounded-xl h-[calc(100vh-2rem)] sticky top-4">

      {/* Welcome Section */}
      <div className="p-5 border-b rounded-t-xl text-center">
        <p className="text-lg font-semibold ">
          Welcome, {user?.name || 'User'} 👋
        </p>
        {/* <p className="text-sm text-gray-700 truncate">
          {user?.email || ''}
        </p> */}
      </div>

      {/* Menu Section */}
      <nav className="p-3 space-y-1">
        {menu.map((item) => {
          const Icon = item.icon
          const isActive = active === item.key
          return (
            <button
              key={item.key}
              onClick={() => onChange(item.key)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-left transition-colors ${isActive ? 'bg-indigo-600 text-white' : 'hover:bg-gray-100'
                }`}
            >
              <Icon size={18} /> {item.label}
            </button>
          )
        })}
      </nav>

      {/* Date & Time Section (gap below menu) */}
      <div className="p-4 mt-4 border-t text-sm text-gray-700 text-center">
        <div className="font-medium">
          {now.toLocaleDateString('en-GB')}
        </div>
        <div className="text-gray-500">
          {now.toLocaleTimeString()}
        </div>
      </div>

    </aside>
  )
}
