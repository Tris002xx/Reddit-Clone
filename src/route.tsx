import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./index.css";

// Components
import App from "./App.tsx";

// Pages
import HomePage from "./pages/HomePage.tsx";
import ProfilePage from "./pages/ProfilePage.tsx";
import SubthreaditPage from "./pages/SubthreaditPage.tsx";

// Loaders
import DashboardLoader from "./loaders/DashboardLoader.ts";
import PostsLoader from "./loaders/PostsLoader.ts";

// Actions
import createPostAction from "./actions/createPostAction.ts";
import OverviewPostPage from "./pages/OverviewPostPage.tsx";
import PostFormPage from "./pages/PostFormPage.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, loader: PostsLoader, Component: HomePage },
      { path: "post", Component: OverviewPostPage },
      { path: "profile", Component: ProfilePage },
      {
        path: "submit",
        action: createPostAction,
        Component: PostFormPage,
      },
      {
        path: "submit/:subthreaditName",
        action: createPostAction,
        Component: PostFormPage,
      },
      {
        path: "subthreadit/:subthreaditName",
        loader: DashboardLoader,
        Component: SubthreaditPage,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
