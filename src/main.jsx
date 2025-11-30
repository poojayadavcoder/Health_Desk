
import { StrictMode } from 'react'
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
// import "./App.css";
import App from "./App.jsx";
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import FAQ from './pages/FAQ.jsx';
import Contact from './pages/Contact.jsx';
import Blog from './pages/Blog.jsx';
import Shop from './pages/Shop.jsx';




const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: (
          <About />
        ),
      },
      {
        path: "/faq",
        element: (
          <FAQ />
        ),
      },
      {
        path: "/contact",
        element: (
          <Contact />
        ),
      },
      {
        path: "/blog",
        element: (
          <Blog />
        ),
      },
      {
        path: "/shop",
        element: (
          <Shop />
        ),
      },
      
      
      
      
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
 );