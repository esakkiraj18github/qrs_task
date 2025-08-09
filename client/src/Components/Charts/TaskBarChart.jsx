import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { format } from 'date-fns'

function mergeSeries(created = [], completed = [], deleted = []) {
  const map = new Map()
  const add = (arr, key) => {
    arr.forEach(({ _id, count }) => {
      const d = _id
      if (!map.has(d)) map.set(d, { date: d, created: 0, completed: 0, deleted: 0 })
      map.get(d)[key] = count
    })
  }
  add(created, 'created')
  add(completed, 'completed')
  add(deleted, 'deleted')
  return Array.from(map.values()).sort((a, b) => (a.date < b.date ? -1 : 1))
}

export default function TaskBarChart({ series }) {
  const data = mergeSeries(series?.createdSeries, series?.completedSeries, series?.deletedSeries).map((d) => ({
    ...d,
    label: (() => {
      try { return format(new Date(d.date), 'MMM d') } catch { return d.date }
    })(),
  }))

  return (
    <div className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="created" fill="#6366f1" name="Created" />
          <Bar dataKey="completed" fill="#22c55e" name="Completed" />
          <Bar dataKey="deleted" fill="#ef4444" name="Deleted" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}


