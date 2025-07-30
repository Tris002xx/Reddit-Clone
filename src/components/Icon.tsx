import { type ReactElement } from "react";
import { IconContext } from "react-icons";

interface IconProps {
  icon: ReactElement;
  title: string;
  href?: string;
  color?: string;
  size?: string;
  className?: string;
}

const Icon = ({
  icon,
  title,
  href = "",
  color = "",
  size = "34",
  className = "",
}: IconProps) => {
  return (
    <IconContext.Provider
      value={{
        color,
        size,
        className,
      }}
    >
      <a href={href} className="flex gap-2 p-2 items-center">
        <div>{icon}</div>
        <h3>{title}</h3>
      </a>
    </IconContext.Provider>
  );
};

export default Icon;
