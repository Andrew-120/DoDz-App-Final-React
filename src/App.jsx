import { RouterProvider } from 'react-router-dom'
import './App.css'
import { router } from './routing/AppRoute'
import AuthContextProvider, { AuthContext } from './context/AuthContext'
import { ToastContainer } from 'react-toastify'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

function App() {

  return (
    <>
    <QueryClientProvider client={new QueryClient()}>
      <AuthContextProvider>
        <RouterProvider router={router} />
        <ToastContainer />
      </AuthContextProvider>
    </QueryClientProvider>
    </>
  )
}

export default App
