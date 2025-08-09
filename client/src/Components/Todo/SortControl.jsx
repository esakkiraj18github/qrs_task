import { useTodos } from '../../hooks/useTodos'

export default function SortControl() {
  const { sortBy, setSortBy, sortOrder, setSortOrder } = useTodos()

  return (
    <div className="flex items-end gap-3">
      <div>
        <label className="block text-sm font-medium">Sort By</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-md border px-3 py-2">
          <option value="createdAt">Created</option>
          <option value="title">Title</option>
          <option value="updatedAt">Updated</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Order</label>
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="rounded-md border px-3 py-2">
          <option value="asc">Asc</option>
          <option value="desc">Desc</option>
        </select>
      </div>
    </div>
  )
} 