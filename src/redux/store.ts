import { configureStore } from '@reduxjs/toolkit'
import userReducer from './user-slice'
import articleReducer from './article-slice'

export const store = configureStore({
  reducer: {
    user: userReducer, 
    article: articleReducer,

  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

