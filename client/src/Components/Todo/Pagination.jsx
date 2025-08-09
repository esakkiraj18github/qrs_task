import { useTodos } from '../../hooks/useTodos'

export default function Pagination() {
  const { page, setPage, total, limit } = useTodos()

  const totalPages = Math.max(1, Math.ceil(total / limit))

  function prev() { setPage((p) => Math.max(1, p - 1)) }
  function next() { setPage((p) => Math.min(totalPages, p + 1)) }

  return (
    <div className="flex items-center justify-between">
      <button onClick={prev} disabled={page <= 1} className="px-3 py-1.5 rounded-md border disabled:opacity-50">Prev</button>
      <p className="text-sm text-gray-600">Page {page} of {totalPages}</p>
      <button onClick={next} disabled={page >= totalPages} className="px-3 py-1.5 rounded-md border disabled:opacity-50">Next</button>
    </div>
  )
} 