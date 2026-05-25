import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch } from '../redux/store'
import { loading } from '../redux/article-slice'
import { selectArticles, selectArticlesError, selectArticlesLoading } from '../redux/article-selectors'
import NewsCard from './NewsCard'
import Sorting from './Sorting'
import Pagination from '../utils/pagination'
import type { Article, NewsCategory, NewsPeriod } from '../types'

const sortNews: { id: NewsCategory, label: string }[] = [
    { id: 'space', label: 'Космос' },
    { id: 'general', label: 'Главное' },
    { id: 'technology', label: 'Технологии' },
    { id: 'business', label: 'Бизнес' },
    { id: 'sports', label: 'Спорт' },
]
const STORAGE_KEY_CATEGORY = 'selected_news_category'
const VALID_CATEGORIES: NewsCategory[] = ['space', 'general', 'technology', 'business', 'sports']
const ITEMS_PER_PAGE = 12
function readSavedCategory(): NewsCategory {
    try {
        const raw = localStorage.getItem(STORAGE_KEY_CATEGORY)
        if (raw && VALID_CATEGORIES.includes(raw as NewsCategory)) {
            return raw as NewsCategory
        }
    } catch {
    }
    return 'space'
}

const NewsArticles: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>()
    const items = useSelector(selectArticles)
    const load = useSelector(selectArticlesLoading)
    const error = useSelector(selectArticlesError)
    const [sortNew, setSortNew] = useState('-published_at')
    const [activCategory, setActivCategory] = useState<NewsCategory>(() => readSavedCategory())
    const [period, setPeriod] = useState<NewsPeriod>('all')
    const [fromDate, setFromDate] = useState('')
    const [toDate, setToDate] = useState('')
    const [currentPage, setCurrentPage] = useState(1)

    useEffect(() => {
        const request = dispatch(
            loading({
                limit: 100,
                start: 0,
                order: sortNew,
                category: activCategory,
            })
        )

        return () => {
            request.abort()
        }
    }, [dispatch, sortNew, activCategory])
    // когда меняем категорию, возвращаемся на первую страницу
    useEffect(() => {
        setCurrentPage(1)
    }, [sortNew, activCategory, period, fromDate, toDate])
    const filteredItems: Article[] = []
    const now = new Date()
    for (let i = 0; i < items.length; i++) {
        const oneItem = items[i]

        if (!oneItem.publishedAt) {
            continue
        }

        const newsDate = new Date(oneItem.publishedAt)
        if (Number.isNaN(newsDate.getTime())) {
            continue
        }

        if (period === 'all') {
            filteredItems.push(oneItem)
        } else if (period === 'day') {
            const day = new Date(now)
            day.setDate(day.getDate() - 1)

            if (newsDate >= day && newsDate <= now) {
                filteredItems.push(oneItem)
            }
        } else if (period === 'week') {
            const week = new Date(now)
            week.setDate(week.getDate() - 7)

            if (newsDate >= week && newsDate <= now) {
                filteredItems.push(oneItem)
            }
        } else if (period === 'month') {
            const month = new Date(now)
            month.setMonth(month.getMonth() - 1)

            if (newsDate >= month && newsDate <= now) {
                filteredItems.push(oneItem)
            }
        } else if (period === 'range') {
            // если даты не выбраны, показываем все
            if (!fromDate || !toDate) {
                filteredItems.push(oneItem)
            } else {
                const start = new Date(fromDate)
                const end = new Date(toDate)
                // устанавливаем время конца дня
                end.setHours(23, 59, 59, 999)

                if (newsDate >= start && newsDate <= end) {
                    filteredItems.push(oneItem)
                }
            }
        }
    }
    // пагинация
    const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE))
    const safePage = Math.min(currentPage, totalPages)
    const startIndex = (safePage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    const pageItems = filteredItems.slice(startIndex, endIndex)

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <Sorting
                sortOrder={sortNew}
                onSortChange={setSortNew}
                period={period}
                onPeriodChange={(value) => setPeriod(value as NewsPeriod)}
                fromDate={fromDate}
                toDate={toDate}
                onFromDateChange={setFromDate}
                onToDateChange={setToDate}
            />
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
                {sortNews.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => {
                            setActivCategory(cat.id)
                            try {
                                localStorage.setItem(STORAGE_KEY_CATEGORY, cat.id)
                            } catch {
                              
                            }
                        }}
                        style={{
                            padding: '10px 20px',
                            borderRadius: '20px',
                            border: 'none',
                            cursor: 'pointer',
                            backgroundColor: activCategory === cat.id ? '#0b80fd' : '#eee',
                            color: activCategory === cat.id ? '#fff' : '#454444',
                            fontWeight: 'bold'
                        }}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            {error && (
                <div style={errorStyle}>
                    <strong>Ошибка</strong> {error}
                </div>
            )}

            {load && <h2 style={{ textAlign: 'center' }}>Загрузка</h2>}

            <div style={{ opacity: load ? 0.6 : 1, transition: 'opacity 0.2s' }}>
                <div style={gridStyle}>
                    {pageItems.map((article) => (
                        <NewsCard key={article.id} article={article} />
                    ))}
                </div>
                <Pagination
                    currentPage={safePage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
                {!load && !error && filteredItems.length === 0 && (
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