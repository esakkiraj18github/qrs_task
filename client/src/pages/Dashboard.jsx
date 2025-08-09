import { useEffect, useState } from 'react'
import Layout from '../Components/Layout'
import TodoForm from '../Components/Todo/TodoForm'
import TodoList from '../Components/Todo/TodoList'
import { useTodos } from '../hooks/useTodos'
import { motion } from 'framer-motion'
import { useAuth } from '../hooks/useAuth'
import Sidebar from '../Components/Sidebar'
import Topbar from '../Components/Topbar'
import { useDispatch, useSelector } from 'react-redux'
import { fetchStats } from '../store/statsSlice'
import Filters from '../Components/Todo/Filters'
import TaskBarChart from '../Components/Charts/TaskBarChart'
import ActivityList from '../Components/Todo/ActivityList'

export default function Dashboard() {
  const { fetchTodos, page, limit, search, status, priority, sortBy, sortOrder } = useTodos()
  const { user } = useAuth()
  const [active, setActive] = useState('overview')
  const dispatch = useDispatch()
  const { totals, series, loading: statsLoading } = useSelector((s) => s.stats)

  useEffect(() => { fetchTodos() }, [page, limit, search, status, priority, sortBy, sortOrder])
  useEffect(() => { dispatch(fetchStats('7d')) }, [dispatch])

  return (
    <Layout>
      <Topbar title="Task Management" onQuickAdd={() => setActive('add')} />
      <div className="grid grid-cols-1 md:grid-cols-[18rem_1fr] gap-6 mt-4 min-h-[calc(100vh-6rem)]">
        <Sidebar active={active} onChange={setActive} />
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="flex flex-col gap-6">
          {active === 'overview' && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2 space-y-6">
                <div className="rounded-2xl bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-md border border-white/50 shadow p-5">
                  <h2 className="text-xl font-semibold mb-4">Welcome back, {user?.name}</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="rounded-xl bg-white/70 border border-white/60 shadow p-4"><p className="text-xs text-gray-500">Total Tasks</p><p className="text-2xl font-semibold">{statsLoading ? '—' : totals?.total ?? 0}</p></div>
                    <div className="rounded-xl bg-white/70 border border-white/60 shadow p-4"><p className="text-xs text-gray-500">Completed</p><p className="text-2xl font-semibold">{statsLoading ? '—' : totals?.completed ?? 0}</p></div>
                    <div className="rounded-xl bg-white/70 border border-white/60 shadow p-4"><p className="text-xs text-gray-500">Pending</p><p className="text-2xl font-semibold">{statsLoading ? '—' : totals?.pending ?? 0}</p></div>
                    <div className="rounded-xl bg-white/70 border border-white/60 shadow p-4"><p className="text-xs text-gray-500">Updated Today</p><p className="text-2xl font-semibold">{statsLoading ? '—' : totals?.updatedToday ?? 0}</p></div>
                  </div>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-md border border-white/50 shadow p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium">To-Do</h3>
                    <button className="text-sm text-indigo-600 hover:underline" onClick={() => setActive('tasks')}>View all</button>
                  </div>
                  <TodoList />
                </div>
              </div>
              <div className="space-y-6">
                <div className="rounded-2xl bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-md border border-white/50 shadow p-5">
                  <h3 className="font-medium mb-2">Task Status</h3>
                  {series ? <TaskBarChart series={series} /> : <div className="h-48 flex items-center justify-center text-gray-400">Loading chart...</div>}
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-md border border-white/50 shadow p-5"><h3 className="font-medium mb-2">Completed Task</h3><div className="text-gray-500 text-sm">Recent completions will appear here</div></div>
              </div>
            </div>
          )}
          {active === 'add' && (
            <div className="rounded-2xl bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-md border border-white/50 shadow p-5"><h2 className="text-lg font-medium mb-3">Add Task</h2><TodoForm /></div>
          )}
          {active === 'tasks' && (
            <div className="rounded-2xl bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-md border border-white/50 shadow p-5 space-y-3">
              <div className="flex items-center justify-between"><h2 className="text-lg font-medium">Your Tasks</h2></div>
              <Filters />
              <TodoList />
            </div>
          )}
          {active === 'activity' && (
            <div className="rounded-2xl bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-md border border-white/50 shadow p-5"><h2 className="text-lg font-medium mb-3">Recent Activity</h2><ActivityList /></div>
          )}
        </motion.div>
      </div>
    </Layout>
  )
}