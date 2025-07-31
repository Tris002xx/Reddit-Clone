import "./App.css";

// React Tools
import { createContext, useState } from "react";

interface SideBarContextType {
  showSideBar: boolean;
  setShowSideBar: (value: boolean) => void;
}
// Contexts
const SideBarContext = createContext<SideBarContextType | undefined>(undefined);

// Components
import PostsContainer from "./components/PostsContainer";
import SideBar from "./components/SideBar";
import TopBar from "./components/TopBar";

function App() {
  const [showSideBar, setShowSideBar] = useState(false);

  return (
    <>
      <SideBarContext.Provider value={{ showSideBar, setShowSideBar }}>
        <TopBar></TopBar>
        <main className="flex gap-20 h-[calc(100vh-4rem)] overflow-hidden">
          <SideBar></SideBar>
          <PostsContainer></PostsContainer>
        </main>
      </SideBarContext.Provider>
    </>
  );
}

export { SideBarContext };
export default App;
