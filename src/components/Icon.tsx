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
  color = "#FF4500",
  size = "24",
  className = "",
}: IconProps) => {
  return (
    <IconContext.Provider
      value={{
        color,
        size,
      }}
    >
      <a
        href={href}
        className={
          "ease-in-out duration-300 flex gap-2 p-2 items-center rounded-3xl light:bg-white light:hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 " +
          className
        }
      >
        <div>{icon}</div>
        <h3>{title}</h3>
      </a>
    </IconContext.Provider>
  );
};

export default Icon;
