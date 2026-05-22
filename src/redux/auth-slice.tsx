import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { baseUrl, API } from '../config/api'
import { setUserAfterLogin } from './user-slice'
import type { ActivationData, SignInData } from '../types'

const TOKEN_KEY = 'blog_access_token'

export type AuthState = {
  token: string | null
  activationStatus: 'idle' | 'loading' | 'success' | 'error'
  activationMessage: string
  signInStatus: 'idle' | 'loading' | 'success' | 'error'
  signInMessage: string
}

function readToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

const initialState: AuthState = {
  token: readToken(),
  activationStatus: 'idle',
  activationMessage: '',
  signInStatus: 'idle',
  signInMessage: '',
}

export const signIn = createAsyncThunk(
  'auth/signIn',
  async (data: SignInData, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(`${baseUrl}${API.authSignIn}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        return rejectWithValue('Неверный email или пароль')
      }

      const meResponse = await fetch(`${baseUrl}${API.authUsersMe}`, {
        headers: { Authorization: `Bearer ${result.access}` },
      })

      if (meResponse.ok) {
        const userData = await meResponse.json()
        dispatch(
          setUserAfterLogin({
            id: userData.id,
            name: userData.username,
          }),
        )
      }

      return result.access as string
    } catch {
      return rejectWithValue('Проверьте соединение с интернетом.')
    }
  },
)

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
    resetSignIn: (state) => {
      state.signInStatus = 'idle'
      state.signInMessage = ''
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signIn.pending, (state) => {
        state.signInStatus = 'loading'
        state.signInMessage = ''
      })
      .addCase(signIn.fulfilled, (state, action) => {
        state.token = action.payload
        localStorage.setItem(TOKEN_KEY, action.payload)
        state.signInStatus = 'success'
        state.signInMessage = ''
      })
      .addCase(signIn.rejected, (state, action) => {
        state.signInStatus = 'error'
        state.signInMessage =
          (action.payload as string) || 'Неверный email или пароль'
      })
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

export const { setToken, clearToken, resetActivation, resetSignIn } = authSlice.actions
export default authSlice.reducer
