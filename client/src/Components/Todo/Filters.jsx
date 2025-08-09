import { useTodos } from '../../hooks/useTodos'

export default function Filters() {
  const { search, setSearch, status, setStatus, priority, setPriority } = useTodos()

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="flex-1">
        <label className="block text-sm font-medium">Search</label>
        <input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-md border px-3 py-2" placeholder="Search title..." />
      </div>
      <div>
        <label className="block text-sm font-medium">Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-md border px-3 py-2">
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Priority</label>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} className="rounded-md border px-3 py-2">
          <option value="all">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
    </div>
  )
} 