import "./App.css";

// React Tools
import { Outlet } from "react-router";

// Contexts
import { AuthProvider } from "./contexts/AuthContext";
import { SideBarProvider } from "./contexts/SideBarContext";

// Components
import SideBar from "./components/SideBar";
import TopBar from "./components/TopBar";

function App() {
  return (
    <>
      <AuthProvider>
        <SideBarProvider>
          <TopBar></TopBar>
          {/* <main className="flex gap-12 h-[calc(100vh-4rem)] overflow-hidden"> */}
          <main className="flex h-[calc(100vh-4rem)] overflow-hidden">
            <SideBar></SideBar>
            <Outlet />
          </main>
        </SideBarProvider>
      </AuthProvider>
    </>
  );
}
export default App;
