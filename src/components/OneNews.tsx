import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useSelector } from 'react-redux'
import type { RootState } from '../redux/store'

export function OneNews() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const items = useSelector((state: RootState) => state.article.items)

    const article = useMemo(() => {
        if (!id) return null
        return items.find((item) => item.id.toString() === id) || null
    }, [id, items])

    if (!article) {
        return (
            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
                <button onClick={() => navigate(-1)} style={{ marginBottom: '16px' }}>
                    Назад
                </button>
                <h2>Новость не найдена</h2>
                <p>Открой новость из списка на странице Blog</p>
            </div>
        )
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <button onClick={() => navigate(-1)} style={{ marginBottom: '16px', border: '1px' }}>
                Назад
            </button>
            <h1>{article.title}</h1>
            <img
                src={article.imageUrl}
                alt={article.title}
                style={{ width: '100%', borderRadius: '10px', margin: '12px 0' }}
            />
            <p style={{ color: '#666' }}>
                {new Date(article.publishedAt).toLocaleString('ru-RU')} · {article.newsSite}
            </p>
            <p style={{ fontSize: '18px', lineHeight: '1.6' }}>{article.summary}</p>
            <a href={article.url} target="_blank" rel="noreferrer">
                Читать оригинал
            </a>
        </div>
    )
}