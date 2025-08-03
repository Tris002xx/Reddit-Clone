import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./index.css";

// Components
import App from "./App.tsx";
import Dashboard from "./components/Dashboard";
import PostsContainer from "./components/PostsContainer.tsx";

// Loaders
import DashboardLoader from "./loaders/dashboardLoader.ts";
const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { path: "dashboard", loader: DashboardLoader, Component: Dashboard },
      { path: "post", Component: PostsContainer },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>
);
