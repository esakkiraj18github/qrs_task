import { useState } from 'react'
import { useTodos } from '../../hooks/useTodos'
import { CheckCircle2, Circle, Pencil, Trash2, CalendarDays, Flag, Save, X } from 'lucide-react'
import ConfirmDialog from '../ui/ConfirmDialog'

export default function TodoItem({ todo, index, provided, snapshot }) {
  const { setCompleted, removeTodo, editTodo } = useTodos()
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)
  const [description, setDescription] = useState(todo.description || '')
  const [openConfirm, setOpenConfirm] = useState(false)

  async function toggleComplete() {
    await setCompleted(todo._id, !todo.completed)
  }

  async function handleDelete() {
    await removeTodo(todo._id)
  }

  async function handleSave() {
    const payload = {}
    if (title.trim() && title !== todo.title) payload.title = title.trim()
    if ((description || '') !== (todo.description || '')) payload.description = description
    if (Object.keys(payload).length) {
      await editTodo(todo._id, payload)
    }
    setIsEditing(false)
  }

  function handleCancel() {
    setTitle(todo.title)
    setDescription(todo.description || '')
    setIsEditing(false)
  }

  const priorityColor = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700',
  }[todo.priority || 'medium']

  return (
    <div ref={provided?.innerRef} {...provided?.draggableProps} {...provided?.dragHandleProps} className={`rounded-xl border p-4 ${snapshot?.isDragging ? 'bg-gray-50' : 'bg-white'} shadow-sm`}> 
      <div className="flex items-start gap-3">
        <button onClick={toggleComplete} className="mt-1 text-gray-500 hover:text-gray-700">
          {todo.completed ? <CheckCircle2 size={22} className="text-green-600" /> : <Circle size={22} />}
        </button>
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-2">
              <input className="w-full border rounded-md px-2 py-1" value={title} onChange={(e) => setTitle(e.target.value)} />
              <textarea rows={2} className="w-full border rounded-md px-2 py-1" value={description} onChange={(e) => setDescription(e.target.value)} />
              <div className="flex items-center gap-2">
                <button onClick={handleSave} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-green-600 text-white hover:bg-green-700"><Save size={16} /> Save</button>
                <button onClick={handleCancel} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-gray-200 hover:bg-gray-300"><X size={16} /> Cancel</button>
              </div>
            </div>
          ) : (
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className={`font-medium truncate ${todo.completed ? 'line-through text-gray-400' : ''}`}>{todo.title}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${priorityColor}`}>
                  <Flag size={12} /> {(todo.priority || 'medium').toUpperCase()}
                </span>
                {todo.dueDate && (
                  <span className="inline-flex items-center gap-1 text-xs text-gray-600">
                    <CalendarDays size={14} /> {new Date(todo.dueDate).toLocaleDateString()}
                  </span>
                )}
              </div>
              {todo.description ? <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">{todo.description}</p> : null}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button className="text-blue-600 hover:text-blue-700" title="Edit" onClick={() => setIsEditing((v) => !v)}>
            <Pencil size={18} />
          </button>
          <button className="text-red-600 hover:text-red-700" title="Delete" onClick={() => setOpenConfirm(true)}>
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      <ConfirmDialog
        open={openConfirm}
        onCancel={() => setOpenConfirm(false)}
        onConfirm={() => { setOpenConfirm(false); handleDelete() }}
        title="Delete this task?"
        message="This action cannot be undone."
        confirmText="Delete"
      />
    </div>
  )
} 