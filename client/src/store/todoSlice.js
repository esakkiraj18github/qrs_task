import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { createTodo, deleteTodo, listTodos, toggleTodo, updateTodo } from '../services/todoService'
import { fetchStats } from './statsSlice'

const initialState = {
  items: [],
  loading: false,
  error: null,
  page: 1,
  limit: 10,
  total: 0,
  search: '',
  status: 'all',
  priority: 'all',
  sortBy: 'createdAt',
  sortOrder: 'desc',
}

export const fetchTodos = createAsyncThunk('todo/fetch', async (_, { getState, rejectWithValue }) => {
  try {
    const { page, limit, search, status, sortBy, sortOrder, priority } = getState().todo
    const params = { page, limit, search, status, sortBy, sortOrder, priority }
    const data = await listTodos(params)
    return {
      items: data.items || data.data || data.todos || [],
      total: data.total || 0,
    }
  } catch (err) {
    return rejectWithValue(err?.response?.data?.message || err.message || 'Failed to fetch todos')
  }
})

export const addTodo = createAsyncThunk('todo/add', async (payload, { dispatch, rejectWithValue }) => {
  try {
    const created = await createTodo(payload)
    dispatch(fetchStats('7d'))
    dispatch(fetchTodos())
    return created
  } catch (err) {
    return rejectWithValue(err?.response?.data?.message || err.message || 'Failed to create todo')
  }
})

export const editTodo = createAsyncThunk('todo/edit', async ({ id, payload }, { dispatch, rejectWithValue }) => {
  try {
    const updated = await updateTodo(id, payload)
    dispatch(fetchStats('7d'))
    dispatch(fetchTodos())
    return updated
  } catch (err) {
    return rejectWithValue(err?.response?.data?.message || err.message || 'Failed to update todo')
  }
})

export const removeTodo = createAsyncThunk('todo/remove', async (id, { dispatch, rejectWithValue }) => {
  try {
    await deleteTodo(id)
    dispatch(fetchStats('7d'))
    dispatch(fetchTodos())
    return id
  } catch (err) {
    return rejectWithValue(err?.response?.data?.message || err.message || 'Failed to delete todo')
  }
})

export const setCompleted = createAsyncThunk('todo/complete', async ({ id, completed }, { dispatch, rejectWithValue }) => {
  try {
    const updated = await toggleTodo(id, completed)
    dispatch(fetchStats('7d'))
    dispatch(fetchTodos())
    return updated
  } catch (err) {
    return rejectWithValue(err?.response?.data?.message || err.message || 'Failed to toggle todo')
  }
})

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    setPage(state, action) { state.page = action.payload },
    setLimit(state, action) { state.limit = action.payload },
    setSearch(state, action) { state.search = action.payload },
    setStatus(state, action) { state.status = action.payload },
    setPriority(state, action) { state.priority = action.payload },
    setSortBy(state, action) { state.sortBy = action.payload },
    setSortOrder(state, action) { state.sortOrder = action.payload },
    reorderTodos(state, action) {
      const { sourceIndex, destinationIndex } = action.payload
      if (destinationIndex == null || sourceIndex === destinationIndex) return
      const next = [...state.items]
      const [moved] = next.splice(sourceIndex, 1)
      next.splice(destinationIndex, 0, moved)
      state.items = next
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.items = action.payload.items
        state.total = action.payload.total
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Failed to fetch todos'
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        // optimistic already refreshed by fetchTodos
      })
      .addCase(editTodo.fulfilled, (state, action) => {
        // list refreshed
      })
      .addCase(removeTodo.fulfilled, (state, action) => {
        // list refreshed
      })
      .addCase(setCompleted.fulfilled, (state, action) => {
        // list refreshed
      })
  }
})

export const { setPage, setLimit, setSearch, setStatus, setPriority, setSortBy, setSortOrder, reorderTodos } = todoSlice.actions
export default todoSlice.reducer 