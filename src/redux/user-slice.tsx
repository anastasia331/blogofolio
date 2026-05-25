import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { User, UserState } from '../types'

const TOKEN_KEY = 'blog_access_token'
const USER_ID_KEY = 'blog_user_id'

const defaultUser = (): User => ({
  id: 0,
  name: 'User name',
  status: 'Beginner author',
  info: 'Short profile description.',
  avatarUrl: '',
})

function profileKey(userId: number) {
  return `user_profile_${userId}`
}

function loadProfile(userId: number): User | null {
  try {
    const raw = localStorage.getItem(profileKey(userId))
    if (raw) return JSON.parse(raw) as User

    const oldRaw = localStorage.getItem('user_profile')
    if (oldRaw) {
      const old = JSON.parse(oldRaw) as User
      const profile = { ...old, id: userId }
      saveProfile(profile)
      localStorage.removeItem('user_profile')
      return profile
    }
  } catch {
    return null
  }
  return null
}

function saveProfile(user: User) {
  if (user.id) {
    localStorage.setItem(profileKey(user.id), JSON.stringify(user))
  }
}

function readInitialUser(): User | null {
  if (!localStorage.getItem(TOKEN_KEY)) return null

  const rawId = localStorage.getItem(USER_ID_KEY)
  if (!rawId) return null

  const id = Number(rawId)
  if (!id) return null

  return loadProfile(id)
}

const initialState: UserState = {
  currentUser: readInitialUser(),
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        state.currentUser = {
          ...state.currentUser,
          ...action.payload,
        } as User
        saveProfile(state.currentUser)
      }
    },
    setUserAfterLogin: (state, action: PayloadAction<{ id: number; name: string }>) => {
      const saved = loadProfile(action.payload.id)
      if (saved) {
        state.currentUser = {
          ...saved,
          id: action.payload.id,
          name: action.payload.name,
        }
      } else {
        state.currentUser = {
          ...defaultUser(),
          id: action.payload.id,
          name: action.payload.name,
        }
      }
      localStorage.setItem(USER_ID_KEY, String(action.payload.id))
      saveProfile(state.currentUser)
    },
    clearUser: (state) => {
      state.currentUser = null
      localStorage.removeItem(USER_ID_KEY)
    },
  },
})

export const { updateUser, setUserAfterLogin, clearUser } = userSlice.actions
export default userSlice.reducer
