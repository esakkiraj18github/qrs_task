import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getTodoStats } from '../services/todoService'

const initialState = {
  loading: false,
  error: null,
  range: '7d',
  totals: null,
  series: null,
}

export const fetchStats = createAsyncThunk('stats/fetch', async (range, { rejectWithValue }) => {
  try {
    const data = await getTodoStats(range || '7d')
    return { range, totals: data.totals, series: data.series }
  } catch (err) {
    return rejectWithValue(err?.response?.data?.message || err.message || 'Failed to load stats')
  }
})

const statsSlice = createSlice({
  name: 'stats',
  initialState,
  reducers: {
    setRange(state, action) { state.range = action.payload || '7d' },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStats.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.range = action.payload.range
        state.totals = action.payload.totals
        state.series = action.payload.series
      })
      .addCase(fetchStats.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Failed to load stats'
      })
  }
})

export const { setRange } = statsSlice.actions
export default statsSlice.reducer


