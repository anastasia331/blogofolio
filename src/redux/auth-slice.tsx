import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { baseUrl, API } from '../config/api'
import type { ActivationData } from '../types'

const TOKEN_KEY = 'blog_access_token'

export type AuthState = {
  token: string | null
  activationStatus: 'idle' | 'loading' | 'success' | 'error'
  activationMessage: string
}

function readToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

const initialState: AuthState = {
  token: readToken(),
  activationStatus: 'idle',
  activationMessage: '',
}

export const activate = createAsyncThunk(
  'auth/activate',
  async (data: ActivationData, { rejectWithValue }) => {
    const response = await fetch(`${baseUrl}${API.authUsersActivate}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      return rejectWithValue('Ошибка активации')
    }
    return 'Account activated'
  },
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload
      localStorage.setItem(TOKEN_KEY, action.payload)
    },
    clearToken: (state) => {
      state.token = null
      localStorage.removeItem(TOKEN_KEY)
    },
    resetActivation: (state) => {
      state.activationStatus = 'idle'
      state.activationMessage = ''
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(activate.pending, (state) => {
        state.activationStatus = 'loading'
        state.activationMessage = 'Processing...'
      })
      .addCase(activate.fulfilled, (state, action) => {
        state.activationStatus = 'success'
        state.activationMessage = action.payload
      })
      .addCase(activate.rejected, (state, action) => {
        state.activationStatus = 'error'
        state.activationMessage =
          (action.payload as string) || 'Не удалось подтвердить email.'
      })
  },
})

export const { setToken, clearToken, resetActivation } = authSlice.actions
export default authSlice.reducer
