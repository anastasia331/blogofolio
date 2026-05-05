import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { User, UserState } from '../types'

const STORAGE_KEY = 'user_profile'

const getInitialUser = (): User => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)

    return {
        id: 1,
        name: 'Имя пользователя',
        status: 'Начинающий автор',
        info: 'Короткое описание профиля.',
        avatarUrl: '',
    }
}

const initialState: UserState = {
    currentUser: getInitialUser(),
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        updateUser: (state, action: PayloadAction<Partial<User>>) => {
            if (state.currentUser) {
                state.currentUser = {
                    ...state.currentUser,
                    ...action.payload
                } as User
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state.currentUser))
            }
        },
    },
})

export const { updateUser } = userSlice.actions
export default userSlice.reducer