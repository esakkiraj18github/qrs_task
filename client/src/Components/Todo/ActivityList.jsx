import { useEffect, useState } from 'react'
import { useTodos } from '../../hooks/useTodos'
import { CalendarDays, CheckCircle2, Edit3 } from 'lucide-react'

export default function ActivityList() {
  const { todos } = useTodos()
  const [items, setItems] = useState([])

  useEffect(() => {
    const recent = [...todos]
      .filter(t => !t.isDeleted)
      .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
      .slice(0, 8)
      .map(t => ({
        id: t._id,
        title: t.title,
        when: new Date(t.updatedAt || t.createdAt),
        completed: Boolean(t.completed),
      }))
    setItems(recent)
  }, [todos])

  if (!items.length) return <div className="text-gray-500">No recent activity.</div>

  return (
    <ul className="divide-y">
      {items.map((it) => (
        <li key={it.id} className="py-2 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            {it.completed ? <CheckCircle2 size={16} className="text-green-600" /> : <Edit3 size={16} className="text-indigo-600" />}
            <p className="truncate">{it.title}</p>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <CalendarDays size={14} /> {it.when.toLocaleString()}
          </div>
        </li>
      ))}
    </ul>
  )
}




