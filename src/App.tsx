import "./App.css";

// React Tools
import { createContext, useEffect, useState } from "react";
import { Outlet } from "react-router";

interface SideBarContextType {
  showSideBar: boolean;
  setShowSideBar: (value: boolean) => void;
}
// Contexts
const SideBarContext = createContext<SideBarContextType | undefined>(undefined);

// Components
import SideBar from "./components/SideBar";
import TopBar from "./components/TopBar";

function App() {
  // Initialize state from localStorage or default to false
  const [showSideBar, setShowSideBar] = useState(() => {
    const saved = localStorage.getItem("showSideBar");
    return saved !== null ? JSON.parse(saved) : false;
  });

  // Save to localStorage whenever showSideBar changes
  useEffect(() => {
    localStorage.setItem("showSideBar", JSON.stringify(showSideBar));
  }, [showSideBar]);

  return (
    <>
      <SideBarContext.Provider value={{ showSideBar, setShowSideBar }}>
        <TopBar></TopBar>
        <main className="flex gap-12 h-[calc(100vh-4rem)] overflow-hidden">
          <SideBar></SideBar>
          <Outlet />
        </main>
      </SideBarContext.Provider>
    </>
  );
}

export { SideBarContext };
export default App;
