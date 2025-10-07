import Authorization from './authorization/authorization'
import Registration from './authorization/registration'
import Chats from './application/chats'
import { createBrowserRouter, RouterProvider } from 'react-router'

const router = createBrowserRouter([
  {
    path: '/',
    children: [
      {
        path: '/login',
        element: <Authorization />,
      },
      {
        path: '/registration',
        element: <Registration />,
      },
      {
        path: '/chats',
        element: <Chats />,
      },
    ],
  },
])
function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
