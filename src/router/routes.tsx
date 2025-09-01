import { createBrowserRouter } from 'react-router-dom';
import Main from '../pages/list/main';
import NotFound from '../pages/NotFound';
import Write from '../pages/list/write';
import Detail from '../pages/list/detail';
import Layout from '../pages/layout';
import AuthMain from '../pages/auth/main';
import { redirectIfLoggedIn, requireAuth } from '../util/loginCheck';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Main />,
        loader: requireAuth, // 로그인 안됐으면 로그인 페이지로 이동
      },
      {
        path: 'write',
        element: <Write />,
        loader: requireAuth,
      },
      {
        path: ':id',
        element: <Detail />,
        loader: requireAuth,
      },
      {
        path: 'auth',
        element: <AuthMain />,
        loader: redirectIfLoggedIn, // 로그인 돼있으면 홈으로 이동
      },
    ],
  },
]);
