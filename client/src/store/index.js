import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import todoReducer from './todoSlice'
import statsReducer from './statsSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    todo: todoReducer,
    stats: statsReducer,
  },
})

export default store 