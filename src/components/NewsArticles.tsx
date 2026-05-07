import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch } from '../redux/store'
import { loading } from '../redux/article-slice'
import { selectArticles, selectArticlesError, selectArticlesLoading } from '../redux/article-selectors'
import NewsCard from './NewsCard'

const NewsArticles: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>()
    const items = useSelector(selectArticles)
    const load = useSelector(selectArticlesLoading)
    const error = useSelector(selectArticlesError)

    useEffect(() => {
        dispatch(loading({ limit: 12 }))
    }, [dispatch])
   
    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>News</h1>

            {error && (
                <div style={errorStyle}>
                    <strong>Ошибка</strong> {error}
                </div>
            )}

            {load && <h2 style={{ textAlign: 'center' }}>Загрузка</h2>}

            <div style={{ opacity: load ? 0.6 : 1, transition: 'opacity 0.2s' }}>
                <div style={gridStyle}>
                    {items.map((article) => (
                        <NewsCard key={article.id} article={article} />
                    ))}
                </div>

                {!loading && !error && items.length === 0 && (
                    <h3 style={{ textAlign: 'center' }}>Новостей пока нет</h3>
                )}
            </div>
        </div>
    )
}

const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
    alignItems: 'stretch',
}

const errorStyle: React.CSSProperties = {
    padding: '15px',
    backgroundColor: '#fff1f0',
    border: '1px solid #ffa39e',
    color: '#cf1322',
    borderRadius: '8px',
    marginBottom: '20px',
    textAlign: 'center',
}

export default NewsArticles