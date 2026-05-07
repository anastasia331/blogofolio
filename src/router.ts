import { createBrowserRouter, type RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { Main } from './components/Main'
import { PageUserProfile } from './pages/PageUserProfile'
import { PageSettingUserProfile } from './pages/PageSettingUserProfile'
import { PageNews } from './pages/PageNews'
import { PageOneNews } from './pages/PageOneNews'

const routes: RouteObject[] = [
    {
        Component: Layout,
        children: [
            { path: '/',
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

        ],
    },
]

export const router = createBrowserRouter(routes)