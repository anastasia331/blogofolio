import type { Article, GNewsArticle } from '../types'

const SPACE_URL = 'https://api.spaceflightnewsapi.net/v4/articles'
const GENERAL_URL = 'https://gnews.io/api/v4/top-headlines'
const GNEWS_API_KEY = '0466f74902cddbecfc3c9025e3d09f78'

export const GNEWS_MAX_PER_REQUEST = 10
function mapToArticle(a: Record<string, unknown>): Article {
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

function gnewsArticleId(url: string, title: string): number {
    const key = url || title
    let hash = 0
    for (let i = 0; i < key.length; i++) {
        hash = (hash * 31 + key.charCodeAt(i)) | 0
    }
    return Math.abs(hash) || Date.now()
}

function mapGNewsArticle(a: GNewsArticle): Article | null {
    if (!a.title && !a.url) return null

    return {
        id: gnewsArticleId(String(a.url ?? ''), String(a.title ?? '')),
        title: String(a.title ?? ''),
        summary: a.description || a.content || 'Нет описания',
        imageUrl: String(a.image ?? ''),
        newsSite: a.source?.name ?? 'Unknown',
        publishedAt: String(a.publishedAt ?? ''),
        url: String(a.url ?? ''),
    }
}

async function parseApiError(response: Response): Promise<string> {
    try {
        const data = (await response.json()) as { errors?: string[]; message?: string }
        return data.errors?.[0] ?? data.message ?? `HTTP ${response.status}`
    } catch {
        return `HTTP ${response.status}`
    }
}

export const articleService = {
    async getArticles(
        limit = 12,
        offset = 0,
        ordering?: string,
        signal?: AbortSignal
    ): Promise<Article[]> {
        const params = new URLSearchParams({
            limit: String(limit),
            offset: String(offset),
        })
        if (ordering) params.set('ordering', ordering)

        const response = await fetch(`${SPACE_URL}/?${params.toString()}`, { signal })

        if (!response.ok) {
            const message = await parseApiError(response)
            throw new Error(`Ошибка Space API: ${message}`)
        }

        const data = (await response.json()) as { results?: unknown[] }
        if (!Array.isArray(data.results)) {
            throw new Error('Space API: нет массива results')
        }

        return data.results.map((item) =>
            mapToArticle(item as Record<string, unknown>)
        )
    },

    async getGeneralNews(
        category: string,
        max = GNEWS_MAX_PER_REQUEST,
        page = 1,
        signal?: AbortSignal
    ) {
        const perPage = Math.min(max, GNEWS_MAX_PER_REQUEST)
        const url = `${GENERAL_URL}?category=${category}&lang=ru&max=${perPage}&page=${page}&apikey=${GNEWS_API_KEY}`

        const response = await fetch(url, { signal })

        if (!response.ok) {
            const message = await parseApiError(response)
            throw new Error(`Ошибка GNews API: ${message}`)
        }

        const data = (await response.json()) as {
            articles?: GNewsArticle[]
            totalArticles?: number
        }

        if (!data.articles?.length) return { results: [], count: 0 }

        const results = data.articles
            .map((article) => mapGNewsArticle(article))
            .filter((article): article is Article => article !== null)

        return {
            results,
            count: data.totalArticles ?? results.length,
        }
    },
}
