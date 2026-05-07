import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { articleService } from '../services/newsServices'
import type { Article, ArticleState } from '../types'

const initialState: ArticleState = {
    items: [],
    loading: false,
    error: null,
}

export const loading = createAsyncThunk<Article[], { limit?: number } | void>(
    'articles/loading',
    async (args) => {
        const limit = args && 'limit' in args ? args.limit : undefined
        return await articleService.getArticles(limit ?? 12)
    }
)

const articleSlice = createSlice({
    name: 'articles',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loading.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(loading.fulfilled, (state, action) => {
                state.loading = false
                state.items = action.payload
            })
            .addCase(loading.rejected, (state) => {
                state.loading = false
                state.error = 'Не удалось загрузить новости. Попробуйте позже.'
            })
    },
})

export default articleSlice.reducer