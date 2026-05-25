import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { baseUrl, API } from '../config/api'
import { clearToken } from '../redux/auth-slice'
import { clearUser, setUserAfterLogin } from '../redux/user-slice'
import type { RootState } from '../redux/store'

export function UserInitializer() {
  const dispatch = useDispatch()
  const token = useSelector((state: RootState) => state.auth.token)
  const userId = useSelector((s: RootState) => s.user.currentUser?.id ?? 0)

  useEffect(() => {
    if (!token) return
    if (userId > 0) return

    const controller = new AbortController()

    fetch(`${baseUrl}${API.authUsersMe}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (response.status === 401) {
          dispatch(clearToken())
          dispatch(clearUser())
          return null
        }
        if (!response.ok) return null
        return response.json()
      })
      .then((data) => {
        if (!data?.id) return

        const name =
          data.username ||
          data.email ||
          [data.first_name, data.last_name].filter(Boolean).join(' ') ||
          'Пользователь'

        dispatch(setUserAfterLogin({ id: data.id, name }))
      })
      .catch(() => {

      })

    return () => controller.abort()
  }, [token, userId, dispatch])

  return null
}
