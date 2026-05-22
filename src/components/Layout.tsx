import { useEffect } from 'react'
import { Outlet } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import Header from './Header'
import { Footer } from './Footer'
import { baseUrl, API } from '../config/api'
import { setUserAfterLogin } from '../redux/user-slice'
import type { RootState } from '../redux/store'

export function Layout() {
  const dispatch = useDispatch()
  const token = useSelector((s: RootState) => s.auth.token)
  const userId = useSelector((s: RootState) => s.user.currentUser?.id)

  useEffect(() => {
    if (!token || userId) return

    fetch(`${baseUrl}${API.authUsersMe}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          dispatch(setUserAfterLogin({ id: data.id, name: data.username }))
        }
      })
  }, [token, userId, dispatch])

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="container py-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}