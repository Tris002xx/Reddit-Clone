import "./App.css";

// React Tools
import { Outlet } from "react-router";

// Contexts
import { AuthProvider } from "./contexts/AuthContext";
import { SideBarProvider } from "./contexts/SideBarContext";
import { ThemeProvider } from "./contexts/ThemeContext";

// Components
import SideBar from "./components/SideBar";
import TopBar from "./components/TopBar";

function App() {
  return (
    <>
      <AuthProvider>
        <ThemeProvider>
          <SideBarProvider>
            <div className="dark:bg-gray-800 dark:text-white ease-in-out duration-300">
              <TopBar />
              <main className="flex h-[calc(100vh-4rem)] overflow-hidden">
                <SideBar />
                <Outlet />
              </main>
            </div>
          </SideBarProvider>
        </ThemeProvider>
      </AuthProvider>
    </>
  );
}
export default App;
