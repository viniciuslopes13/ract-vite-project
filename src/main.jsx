import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Products from "./pages/Products.jsx";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
    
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
            element: <About />,
          },
          {
            path: "/products",
            element: <Products />,
          },
        ],
      },
]);

createRoot(document.getElementById("root")).render(
      <StrictMode>
        <RouterProvider router={router} />
      </StrictMode>
);