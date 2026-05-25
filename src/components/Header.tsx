import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { clearToken } from '../redux/auth-slice'
import { clearUser } from '../redux/user-slice'
import type { RootState } from '../redux/store'

const Header = () => {
  const dispatch = useDispatch()
  const token = useSelector((state: RootState) => state.auth.token)
  const currentUser = useSelector((state: RootState) => state.user.currentUser)
  const navigate = useNavigate()

  function handleLogout() {
    dispatch(clearToken())
    dispatch(clearUser())
    setProfileMenuOpen(false)
    navigate('/')
  }
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)

  const userName =
    currentUser?.name ||
    (token ? 'Загрузка...' : 'User name')
  const userAvatar = currentUser?.avatarUrl || ''
  const [avatarBroken, setAvatarBroken] = useState(false)

  useEffect(() => {
    setAvatarBroken(false)
  }, [userAvatar])

  const showAvatar = Boolean(userAvatar) && !avatarBroken
  const isGuest = !token

  useEffect(() => {
    if (isGuest) setProfileMenuOpen(false)
  }, [isGuest])

  return (
    <header className="navbar navbar-light bg-white border-bottom shadow-sm py-2 sticky-top">
      <div className="container position-relative">
        {isGuest ? (
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 w-100">
            <NavLink to="/" className="navbar-brand fw-bold fs-4 text-dark text-decoration-none mb-0">
              Blogologo
            </NavLink>
            <nav className="d-flex flex-wrap align-items-center gap-2">
              <NavLink to="/" className="nav-link text-secondary py-1">
                Home
              </NavLink>
              <NavLink to="/login" className="btn btn-primary btn-sm">
                Log in
              </NavLink>
              <NavLink to="/signup" className="btn btn-outline-secondary btn-sm">
                Sign up
              </NavLink>
            </nav>
          </div>
        ) : (
          <>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 w-100">
              <NavLink to="/" className="navbar-brand fw-bold fs-4 text-dark text-decoration-none mb-0">
          Blogologo
        </NavLink>

              <nav className="d-none d-lg-flex align-items-center gap-3">
          <NavLink to="/" className="nav-link text-secondary">
            Home
          </NavLink>
          <NavLink to="/news" className="nav-link text-secondary">
            News
          </NavLink>
        </nav>

              <div className="d-flex align-items-center gap-2 ms-lg-auto position-relative">
          <div className="text-end d-none d-sm-block">
            <span className="fw-bold d-block text-dark" style={{ fontSize: '0.9rem' }}>
              {userName}
            </span>
          </div>
                <button
                  type="button"
                  className="rounded-circle border-0 d-flex align-items-center justify-content-center text-white fw-bold overflow-hidden p-0"
            style={{
              width: '40px',
              height: '40px',
              cursor: 'pointer',
              backgroundColor: showAvatar ? 'transparent' : '#6c757d',
            }}
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="true"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
          >
            {showAvatar ? (
              <img
                src={userAvatar}
                      alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={() => setAvatarBroken(true)}
              />
            ) : (
              userName.charAt(0).toUpperCase()
            )}
                </button>

          <button
                  className="navbar-toggler d-lg-none border-0 shadow-none px-2 py-1"
            type="button"
                  aria-label="Меню"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

                {profileMenuOpen && (
          <div
                    className="position-absolute shadow-lg bg-white rounded-3 p-2 end-0"
            style={{
                      top: 'calc(100% + 8px)',
                      width: 'min(260px, 90vw)',
              zIndex: 1050,
              border: '1px solid #eee',
            }}
          >
                    <ul className="nav flex-column small mb-0">
                      <li className="nav-item d-lg-none">
                        <NavLink
                          to="/"
                          className="nav-link text-dark py-2 px-3"
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          Home
                        </NavLink>
                      </li>
                      <li className="nav-item d-lg-none">
                        <NavLink
                          to="/news"
                          className="nav-link text-dark py-2 px-3"
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          News
                        </NavLink>
                      </li>
              <li className="nav-item">
                <NavLink
                  to="/profile"
                  className="nav-link text-dark py-2 px-3"
                          onClick={() => setProfileMenuOpen(false)}
                >
                          My Profile
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/setting-profile"
                  className="nav-link text-dark py-2 px-3"
                          onClick={() => setProfileMenuOpen(false)}
                >
                          Settings
                </NavLink>
              </li>
                      <li className="nav-item border-top mt-1 pt-1">
                <button
                  type="button"
                  className="nav-link text-dark py-2 px-3 border-0 bg-transparent text-start w-100"
                  onClick={handleLogout}
                >
                          Log out
                </button>
              </li>
            </ul>
          </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  )
}

export default Header
