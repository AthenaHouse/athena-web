import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import Root from "./Root.js";
import Home from "./components/Main/Home/Home.jsx";
import { GlobalStyle } from "./utils/GlobalStyle.jsx";

const Academy = lazy(() => import('./components/Main/Academy/Academy.jsx'));
const Contact = lazy(() => import('./components/Main/Contact/Contact.jsx'));
const Project = lazy(() => import('./components/Main/Project/Project.jsx'));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Navigate to={'/home'} replace/>},
      { path: '/home', element: <Home />},
      { path: '/academy', element: <Suspense fallback={null}><Academy /></Suspense> },
      { path: '/projects', element: <Suspense fallback={null}><Project /></Suspense>},
      { path: '/contact', element: <Suspense fallback={null}><Contact /></Suspense>},
      { path: '*', element: <Navigate to={'/home'} replace /> },
    ],
  },
]);

function App() {
  return (
    <>
      <GlobalStyle />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
