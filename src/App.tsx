import { RouterProvider, createBrowserRouter } from 'react-router'
import { routes } from './routes'
import { ToastProvider } from './components/ui/Toast'

const router = createBrowserRouter(routes)

export function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  )
}
