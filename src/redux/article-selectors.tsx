import type { RootState } from './store'

export const selectArticles = (state: RootState) => state.article.items
export const selectArticlesLoading = (state: RootState) => state.article.loading
export const selectArticlesError = (state: RootState) => state.article.error