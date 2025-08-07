import React, {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface ThemeContextType {
  themeMode: string | null;
  setTheme: (value: string) => void;
  osTheme: () => string;
}

// Contexts
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const osTheme = () => {
    // Check for dark mode preference
    localStorage.setItem("showTheme", JSON.stringify(null));
    const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

    if (prefersDarkScheme.matches) {
      // User's system prefers dark mode
      console.log("System theme is dark.");
      return "dark";
    } else {
      // User's system prefers light mode (or no preference set)
      console.log("System theme is light.");
      return "light";
    }
  };
  // Initialize state from localStorage or default to osTheme
  const [themeMode, setTheme] = useState(() => {
    const saved = localStorage.getItem("showTheme");
    return saved !== null ? JSON.parse(saved) : null;
  });

  // Save to localStorage whenever showTheme changes
  useEffect(() => {
    localStorage.setItem("showTheme", JSON.stringify(themeMode));
  }, [themeMode]);

  const value: ThemeContextType = {
    themeMode,
    setTheme,
    osTheme,
  };
  return (
    <ThemeContext.Provider value={value}>
      <div className={themeMode == null ? osTheme() : themeMode}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
