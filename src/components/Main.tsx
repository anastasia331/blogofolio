import React from 'react'
import { Link } from 'react-router'
import { useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import previewImg from '../assets/i.webp'
import mainImg from '../assets/i1.webp'

const GUEST_IMAGES = [
  { src: mainImg, alt: 'Главная иллюстрация' },
  { src: previewImg, alt: 'Превью ленты' },
]

export const Main = () => {
  const isGuest = !useSelector((s: RootState) => s.auth.token)

  if (isGuest) {
    return (
      <div className="mb-4">
        <h1 className="h3 mb-3 text-center">Лента в два клика</h1>
        <p className="text-center text-muted mb-4">
          Зарегистрируйтесь, чтобы открыть ленту и профиль.
        </p>
        <div className="row g-3 justify-content-center">
          {GUEST_IMAGES.map((item) => (
            <div key={item.src} className="col-12 col-md-6 col-lg-5">
              <img
                src={item.src}
                alt={item.alt}
                className="img-fluid rounded shadow-sm w-100"
                style={{ objectFit: 'cover', aspectRatio: '3/2' }}
              />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mb-5">
      <h1 className="h3 mb-3">Главная</h1>
      <p className="text-muted mb-3">Вы авторизованы.</p>
      <Link to="/news" className="btn btn-primary me-2">
        News
      </Link>
      <Link to="/profile" className="btn btn-outline-primary">
        Profile
      </Link>
    </div>
  )
}
