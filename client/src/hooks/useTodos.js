import { useDispatch, useSelector } from 'react-redux'
import { addTodo, editTodo, fetchTodos, removeTodo, reorderTodos, setCompleted, setLimit, setPage, setPriority, setSearch, setSortBy, setSortOrder, setStatus } from '../store/todoSlice'

export function useTodos() {
  const dispatch = useDispatch()
  const state = useSelector((s) => s.todo)

  return {
    todos: state.items,
    loading: state.loading,
    error: state.error,
    page: state.page,
    limit: state.limit,
    total: state.total,
    search: state.search,
    status: state.status,
    priority: state.priority,
    sortBy: state.sortBy,
    sortOrder: state.sortOrder,

    setPage: (v) => dispatch(setPage(typeof v === 'function' ? v(state.page) : v)),
    setLimit: (v) => dispatch(setLimit(typeof v === 'function' ? v(state.limit) : v)),
    setSearch: (v) => dispatch(setSearch(v)),
    setStatus: (v) => dispatch(setStatus(v)),
    setPriority: (v) => dispatch(setPriority(v)),
    setSortBy: (v) => dispatch(setSortBy(v)),
    setSortOrder: (v) => dispatch(setSortOrder(v)),

    fetchTodos: () => dispatch(fetchTodos()),
    addTodo: (payload) => dispatch(addTodo(payload)),
    editTodo: (id, payload) => dispatch(editTodo({ id, payload })),
    removeTodo: (id) => dispatch(removeTodo(id)),
    setCompleted: (id, completed) => dispatch(setCompleted({ id, completed })),
    reorderTodos: (sourceIndex, destinationIndex) => dispatch(reorderTodos({ sourceIndex, destinationIndex })),
  }
} 