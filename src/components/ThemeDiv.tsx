// Update the import path if the hook is located elsewhere, for example:
import { useTheme } from "../hooks/useTheme";

interface ThemeDivProps {
  children: React.ReactNode;
}

const ThemeDiv: React.FC<ThemeDivProps> = ({ children }) => {
  const { osTheme, themeMode } = useTheme();
  return (
    <div className={themeMode == null ? osTheme() : themeMode}>{children}</div>
  );
};

export default ThemeDiv;
