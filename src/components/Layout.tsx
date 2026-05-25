import { Outlet } from 'react-router'
import Header from './Header'
import { Footer } from './Footer'

export function Layout() {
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
