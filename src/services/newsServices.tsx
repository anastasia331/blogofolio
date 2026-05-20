import type { Article } from '../types'

const SPACE_URL = 'https://api.spaceflightnewsapi.net/v4/articles'
const GENERAL_URL = 'https://gnews.io/api/v4/top-headlines'
const GNEWS_API_KEY = '0466f74902cddbecfc3c9025e3d09f78'

function mapSpaceArticleToArticle(a: Record<string, unknown>): Article {
    const site = a.news_site
    const newsSite =
        typeof site === 'string'
            ? site
            : site && typeof site === 'object' && 'name' in site
              ? String((site as { name?: string }).name ?? '')
              : ''

    return {
        id: Number(a.id),
        title: String(a.title ?? ''),
        summary: String(a.summary ?? ''),
        imageUrl: String(a.image_url ?? a.imageUrl ?? ''),
        publishedAt: String(a.published_at ?? a.publishedAt ?? ''),
        newsSite,
        url: String(a.url ?? ''),
    }
}

export const articleService = {

    async getArticles(
        limit = 12,
        offset = 0,
        search?: string,
        ordering?: string
    ): Promise<Article[]> {
        const params = new URLSearchParams({
            limit: String(limit),
            offset: String(offset),
        });
        if (search) params.set('search', search);
        if (ordering) params.set('ordering', ordering);

        const response = await fetch(`${SPACE_URL}/?${params.toString()}`)

        if (!response.ok) {
            throw new Error(`Ошибка Space API: ${response.status}`)
        }

        const data = (await response.json()) as { results?: unknown[] }
        if (!Array.isArray(data.results)) {
            throw new Error('Space API: нет массива results')
        }

        return data.results.map((item) =>
            mapSpaceArticleToArticle(item as Record<string, unknown>)
        )
    },

    // Метод для всех остальных категорий 
    async getGeneralNews(category: string, search: string, max = 100, page = 1) {
        const url = search
            ? `https://gnews.io/api/v4/search?q=${search}&lang=ru&max=${max}&page=${page}&apikey=${GNEWS_API_KEY}`
            : `${GENERAL_URL}?category=${category}&lang=ru&max=${max}&page=${page}&apikey=${GNEWS_API_KEY}`;

        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`Ошибка GNews API: ${response.status}`)
        }

        const data = await response.json()

        if (!data.articles) return { results: [], count: 0 }

        const results = data.articles.map((a: any, index: number) => ({
            id: index + Date.now() + Math.random(),
            title: a.title,
            summary: a.description || a.content || 'Нет описания',
            imageUrl: a.image,
            newsSite: a.source.name,
            publishedAt: a.publishedAt,
            url: a.url
        }))

        return {
            results: results,
            count: data.totalArticles || results.length
        }
    }
}