import React from 'react'
import type { Article } from '../types'
import { Link } from 'react-router'

type NewsCardProps = {
    article: Article
}

function NewsCard({ article }: NewsCardProps) {
    const preview =
        article.summary.length > 150 ? `${article.summary.slice(0, 160)}...` : article.summary

    return (
        <Link to={`/articles/${article.id}`} style={linkStyle}>
            <div style={cardStyle}>
                <div style={imageWrapStyle}>
                    <img src={article.imageUrl} alt={article.title} style={imageStyle} />
                </div>
                <h3 style={titleStyle}>{article.title}</h3>
                <p style={metaStyle}>
                    {new Date(article.publishedAt).toLocaleDateString('ru-RU')}
                    {'  '}
                    <span style={metaSiteStyle}>{article.newsSite}</span>
                </p>
                <p style={summaryStyle}>{preview}</p>
            </div>
        </Link>
    )
}

const linkStyle: React.CSSProperties = {
    textDecoration: 'none',
    color: 'inherit',
    display: 'block',
    height: '100%',
    minWidth: 0,
}

const cardStyle: React.CSSProperties = {
    border: '1px solid #e6e6e6',
    borderRadius: '12px',
    padding: '14px',
    backgroundColor: '#fff',
    boxShadow: '0 6px 18px rgba(0,0,0,0.06)',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    minHeight: 0,
}

const imageWrapStyle: React.CSSProperties = {
    width: '100%',
    height: '180px',
    borderRadius: '10px',
    overflow: 'hidden',
    flexShrink: 0,
    backgroundColor: '#f0f0f0',
}

const imageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
}

const titleStyle: React.CSSProperties = {
    margin: '12px 0 6px 0',
    fontSize: '1.05rem',
    lineHeight: 1.35,
    fontWeight: 600,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    flexShrink: 0,
}

const metaStyle: React.CSSProperties = {
    color: '#666',
    fontSize: '14px',
    margin: '0 0 10px 0',
    lineHeight: 1.3,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
}

const metaSiteStyle: React.CSSProperties = {
    display: 'inline',
}

const summaryStyle: React.CSSProperties = {
    margin: 0,
    marginTop: 'auto',
    fontSize: '14px',
    lineHeight: 1.5,
    color: '#444',
    display: '-webkit-box',
    WebkitLineClamp: 4,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    flexGrow: 1,
    minHeight: 0,
}

export default NewsCard