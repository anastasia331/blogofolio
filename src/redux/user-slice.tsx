import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { User, UserState } from '../types'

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
  return null
}

function saveProfile(user: User) {
  if (user.id) {
    localStorage.setItem(profileKey(user.id), JSON.stringify(user))
  }
}

const getInitUser = (): User => defaultUser()
const initialState: UserState = {
  currentUser: getInitUser(),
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
      saveProfile(state.currentUser)
    },
    clearUser: (state) => {
      state.currentUser = defaultUser()
    },
  },
})
export const { updateUser, setUserAfterLogin, clearUser } = userSlice.actions
export default userSlice.reducer