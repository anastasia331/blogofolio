import { createBrowserRouter, type RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { Main } from './components/Main/Main'
import { PageUserProfile } from './pages/PageUserProfile'
import { PageSettingUserProfile } from './pages/PageSettingUserProfile'
import { PageNews } from './pages/PageNews'
import { PageOneNews } from './pages/PageOneNews'
import { PageSignUp } from './pages/PageSignUp'
import { PageSignIn } from './pages/PageSignIn'
import { PageActivation } from './pages/PageActivation'

const routes: RouteObject[] = [
    {
        Component: Layout,
        children: [
            {
                path: '/',
                Component: Main
            },
            {
                path: '/profile',
                Component: PageUserProfile
            },
            {
                path: '/setting-profile',
                Component: PageSettingUserProfile
            },
            {
                path: '/news',
                Component: PageNews
            },
            {
                path: '/articles/:id',
                Component: PageOneNews
            },
            {
                path: '/signup',
                Component: PageSignUp
            },
            {
                path: '/login',
                Component: PageSignIn
            },
            {
                path: '/activate',
                Component: PageActivation
            },
            {
                path: '/activate/:uid/:token',
                Component: PageActivation
            },
        ],
    },
]

export const router = createBrowserRouter(routes)