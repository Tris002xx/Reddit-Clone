import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./index.css";

// Components
import App from "./App.tsx";
import Dashboard from "./components/Dashboard";
import Home from "./components/Home";
import PostsContainer from "./components/PostsContainer.tsx";
import PostForm from "./components/PostForm.tsx";

// Pages
import ProfilePage from "./pages/ProfilePage.tsx";

// Loaders
import DashboardLoader from "./loaders/DashboardLoader.ts";
import PostsLoader from "./loaders/postsLoader.ts";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, loader: PostsLoader, Component: Home }, // Home page - publicly accessible
      { path: "dashboard", loader: DashboardLoader, Component: Dashboard }, // Keep dashboard for authenticated users
      { path: "post", Component: PostsContainer },
      { path: "profile", Component: ProfilePage },
      { path: "submit", Component: PostForm },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
