import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { login as loginApi, register as registerApi } from '../services/authService'
import { storage } from '../utils/storage'
import { decodeToken, isTokenExpired } from '../utils/token'

const AUTH_STORAGE_KEY = 'auth_token'

const initialToken = storage.get(AUTH_STORAGE_KEY, null)
const validInitialToken = initialToken && !isTokenExpired(initialToken) ? initialToken : null

const initialState = {
  token: validInitialToken,
  user: validInitialToken ? decodeToken(validInitialToken) : null,
  loading: false,
  error: null,
  justRegistered: false,
  justLoggedIn: false,
}

export const loginThunk = createAsyncThunk('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const data = await loginApi(payload)
    const token = data?.token || data?.accessToken
    if (!token) throw new Error('Missing token in response')
    const user = {
      id: data?._id || data?.id,
      name: data?.name || null,
      email: data?.email || null,
      phone: data?.phone || null,
    }
    return { token, user }
  } catch (err) {
    return rejectWithValue(err?.response?.data?.message || err.message || 'Login failed')
  }
})

export const registerThunk = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
  try {
    const data = await registerApi(payload)
    return data
  } catch (err) {
    return rejectWithValue(err?.response?.data?.message || err.message || 'Registration failed')
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null
      state.user = null
      storage.remove(AUTH_STORAGE_KEY)
    },
    setToken(state, action) {
      state.token = action.payload
      state.user = action.payload ? decodeToken(action.payload) : null
      if (action.payload) storage.set(AUTH_STORAGE_KEY, action.payload)
      else storage.remove(AUTH_STORAGE_KEY)
    },
    clearFlags(state) {
      state.justRegistered = false
      state.justLoggedIn = false
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true
        state.error = null
        state.justLoggedIn = false
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.token = action.payload.token
        state.user = action.payload.user || decodeToken(action.payload.token)
        state.justLoggedIn = true
        storage.set(AUTH_STORAGE_KEY, action.payload.token)
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Login failed'
        state.justLoggedIn = false
      })
      .addCase(registerThunk.pending, (state) => {
        state.loading = true
        state.error = null
        state.justRegistered = false
      })
      .addCase(registerThunk.fulfilled, (state) => {
        state.loading = false
        state.error = null
        state.justRegistered = true
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Registration failed'
        state.justRegistered = false
      })
  }
})

export const { logout, setToken, clearFlags } = authSlice.actions
export default authSlice.reducer 