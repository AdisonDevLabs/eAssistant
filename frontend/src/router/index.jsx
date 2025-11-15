import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import MainPage from '../features/serviceTranslation/pages/MainPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';

// Create the browser router configuration
const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />, // Use MainLayout for the main routes
    errorElement: <NotFoundPage />, // Global error page
    children: [
      {
        index: true, // This makes MainPage the default route for "/"
        element: <MainPage />,
      },
      // We can add more pages here later, like:
      // { path: 'about', element: <AboutPage /> },
    ],
  },
]);

// A component that just renders the provider
const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;