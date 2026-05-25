import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { articleService, GNEWS_MAX_PER_REQUEST } from '../services/newsService'
import type { Article, ArticleState, LoadArticlesArgs } from '../types'

const GNEWS_MAX_API_PAGES = 5
const GNEWS_DELAY_MS = 1500

const initialState: ArticleState = {
    items: [],
    loading: false,
    error: null,
}

export const loading = createAsyncThunk<Article[], LoadArticlesArgs | void>(
    'articles/loading',
    async (args, { signal }) => {
        let limit = 12
        let start = 0
        let order = '-published_at'
        let category = 'space'

        if (args) {
            if (args.limit !== undefined) {
                limit = args.limit
            }

            if (args.start !== undefined) {
                start = args.start
            }

            if (args.order !== undefined) {
                order = args.order
            }

            if (args.category !== undefined) {
                category = args.category
            }
        }

        if (category === 'space') {
            return await articleService.getArticles(limit, start, order, signal)
        }

        const pagesToLoad = Math.min(
            Math.ceil(limit / GNEWS_MAX_PER_REQUEST),
            GNEWS_MAX_API_PAGES
        )
        const allArticles: Article[] = []
        const seenUrls = new Set<string>()

        for (let page = 1; page <= pagesToLoad; page++) {
            if (signal.aborted) {
                throw new DOMException('Aborted', 'AbortError')
            }

            if (page > 1) {
                await new Promise((resolve) => setTimeout(resolve, GNEWS_DELAY_MS))
            }

            try {
                const generalNews = await articleService.getGeneralNews(
                    category,
                    GNEWS_MAX_PER_REQUEST,
                    page,
                    signal
                )

                if (generalNews.results.length === 0) {
                    break
                }

                for (const article of generalNews.results) {
                    if (article.url && seenUrls.has(article.url)) continue
                    if (article.url) seenUrls.add(article.url)
                    allArticles.push(article)
                }

                if (allArticles.length >= limit) {
                    break
                }
            } catch (err) {
                if (signal.aborted) {
                    throw err
                }
                if (page === 1) {
                    throw err instanceof Error
                        ? err
                        : new Error('Не удалось загрузить новости')
                }
                break
            }
        }

        if (allArticles.length === 0) {
            throw new Error('Не удалось загрузить новости')
        }

        const sortedNews = [...allArticles].sort((a, b) => {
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
            .addCase(loading.rejected, (state, action) => {
                state.loading = false
                if (action.meta.aborted) return
                state.error =
                    action.error.message || 'Не удалось загрузить новости'
            })
    },
})

export default articleSlice.reducer
