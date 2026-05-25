import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router/dom'
import { UserInitializer } from './components/UserInitializer'
import { store } from './redux/store'
import { router } from './router'

function App() {
  return (
    <Provider store={store}>
      <UserInitializer />
      <RouterProvider router={router} />
    </Provider>
  )
}

export default App