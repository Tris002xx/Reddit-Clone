import React, {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface SideBarContextType {
  showSideBar: boolean;
  setShowSideBar: (value: boolean) => void;
}
// Contexts
const SideBarContext = createContext<SideBarContextType | undefined>(undefined);

interface SideBarProviderProps {
  children: ReactNode;
}
export const SideBarProvider: React.FC<SideBarProviderProps> = ({
  children,
}) => {
  // Initialize state from localStorage or default to false
  const [showSideBar, setShowSideBar] = useState(() => {
    const saved = localStorage.getItem("showSideBar");
    return saved !== null ? JSON.parse(saved) : false;
  });

  // Save to localStorage whenever showSideBar changes
  useEffect(() => {
    localStorage.setItem("showSideBar", JSON.stringify(showSideBar));
  }, [showSideBar]);

  const value: SideBarContextType = {
    showSideBar,
    setShowSideBar,
  };
  return (
    <SideBarContext.Provider value={value}>{children}</SideBarContext.Provider>
  );
};

export default SideBarContext;
