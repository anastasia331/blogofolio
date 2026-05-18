import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { articleService } from '../services/newsServices'
import type { Article, ArticleState, LoadArticlesArgs } from '../types'

const initialState: ArticleState = {
    items: [],
    loading: false,
    error: null,
}

export const loading = createAsyncThunk<Article[], LoadArticlesArgs | void>(
    'articles/loading',
    async (args) => {
        let limit = 12
        let start = 0
        let search = ''
        let order = '-published_at'
        let category = 'space'

        if (args) {
            if (args.limit !== undefined) {
                limit = args.limit
            }

            if (args.start !== undefined) {
                start = args.start
            }

            if (args.search !== undefined) {
                search = args.search
            }

            if (args.order !== undefined) {
                order = args.order
            }

            if (args.category !== undefined) {
                category = args.category
            }
        }

        if (category === 'space') {
            return await articleService.getArticles(limit, start, search, order)
        }
        const generalNews = await articleService.getGeneralNews(category, search)
        const sortedNews = [...generalNews.results].sort((a, b) => {
            const first = new Date(a.publishedAt).getTime()
            const second = new Date(b.publishedAt).getTime()
            if (order === 'published_at') {
                return first - second
            }
            return second - first
        })
        return sortedNews.slice(0, limit)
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
                state.error = 'Не удалось загрузить новости'
            })
    },
})

export default articleSlice.reducer