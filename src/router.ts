import { createBrowserRouter, type RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { Main } from './components/Main'
import { PageUserProfile } from './pages/PageUserProfile'
import { PageSettingUserProfile } from './pages/PageSettingUserProfile'

const routes: RouteObject[] = [
    {
        Component: Layout,
        children: [
            { path: '/', Component: Main },
            { path: '/profile', Component: PageUserProfile },
            { path: '/setting-profile', Component: PageSettingUserProfile },
        ],
    },
]

export const router = createBrowserRouter(routes)