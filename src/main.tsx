import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import HomePage from './pages/HomePage'
import NewRecipePage from './pages/NewRecipePage'
import RecipePage from './pages/RecipePage'
import NotFoundPage from './pages/NotFoundPage'
import MainLayout from './layouts/MainLayout'
import RecipeProvider from './context/RecipeContext'

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <HomePage />
      },
      {
        path: '/recipe/new',
        element: <NewRecipePage />
      },
      {
        path: '/recipe/:id',
        element: <RecipePage />
      },
      {
        // qualsiasi altro indirizzo
        path: '*',
        element: <NotFoundPage />
      }
    ]
  }
])

// entry point dell'app
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RecipeProvider>
      <RouterProvider router={router} />
    </RecipeProvider>
  </StrictMode>,
)
