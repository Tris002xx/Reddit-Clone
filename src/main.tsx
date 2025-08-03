import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";

// Components
import App from "./App.tsx";
import Dashboard from "./components/Dashboard.tsx";
import PostsContainer from "./components/PostsContainer.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="dashboard" element={<Dashboard />}></Route>
          <Route path="post" element={<PostsContainer />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
