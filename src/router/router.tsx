import { createBrowserRouter } from 'react-router';
import { MainPage } from '@pages/MainPage'
import { NotFound } from '@pages/NotFound'
import { Login } from '@pages/Login'
import { Favourites } from '@pages/Favourites'
import { PublicLayout } from '@layout/PublicLayout';
import { GuestRoute } from './guards/GuestRoute';
import { ProtectedRoute } from './guards/ProtectedRoute';

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      // Публичные страницы
      {
        path: '/',
        element: <MainPage />,
      },


      // Только для неавторизованных
      {
        element: <GuestRoute />,
        children: [
          {
            path: 'login',
            element: <Login />,
          },
        ],
      },

      // Только для авторизованных
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: 'favourites',
            element: <Favourites />,
          },
          // {
          //   path: '/offer/:id',
          //   element: <Offer />,
          // },
        ],
      },

      // 404
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);
