import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import type { RootState } from '../redux/store'

const Header = () => {
  const currentUser = useSelector((state: RootState) => state.user.currentUser)
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const userName = currentUser?.name || 'Имя пользователя'
  const userAvatar = currentUser?.avatarUrl || ''
  const [avatarBroken, setAvatarBroken] = useState(false)

  useEffect(() => {
    setAvatarBroken(false)
  }, [userAvatar])

  const showAvatar = Boolean(userAvatar) && !avatarBroken

  return (
    <header className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm py-2 sticky-top">
      <div className="container position-relative">
        <NavLink to="/" className="navbar-brand fw-bold fs-4 text-dark text-decoration-none">
          Blogologo
        </NavLink>

        <nav className="d-none d-lg-flex gap-3">
          <NavLink to="/" className="nav-link text-secondary">
            Home
          </NavLink>
          <NavLink to="/news" className="nav-link text-secondary">
            News
          </NavLink>
        </nav>

        <div className="d-flex align-items-center gap-3 ms-auto">
          <div className="text-end d-none d-sm-block">
            <span className="fw-bold d-block text-dark" style={{ fontSize: '0.9rem' }}>
              {userName}
            </span>
          </div>

          <div
            className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold overflow-hidden"
            style={{
              width: '40px',
              height: '40px',
              cursor: 'pointer',
              backgroundColor: showAvatar ? 'transparent' : '#6c757d',
            }}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {showAvatar ? (
              <img
                src={userAvatar}
                alt="Profile"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={() => setAvatarBroken(true)}
              />
            ) : (
              userName.charAt(0).toUpperCase()
            )}
          </div>

          <button
            className="navbar-toggler d-block border-0 shadow-none"
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        {isMenuOpen && (
          <div
            className="position-absolute shadow-lg bg-white rounded-3 p-3"
            style={{
              top: '60px',
              right: '12px',
              width: '250px',
              zIndex: 1050,
              border: '1px solid #eee',
            }}
          >
            <ul className="nav flex-column">
              <li className="nav-item">
                <NavLink
                  to="/profile"
                  className="nav-link text-dark py-2 px-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Мой профиль
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/setting-profile"
                  className="nav-link text-dark py-2 px-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Настройки
                </NavLink>
              </li>
              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link text-dark py-2 px-3 border-0 bg-transparent text-start w-100"
                  onClick={() => {
                    setIsMenuOpen(false)
                    navigate('/')
                  }}
                >
                  Главная
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header