import { type ReactElement } from "react";
import { IconContext } from "react-icons";
import { Link } from "react-router";

interface IconProps {
  icon: ReactElement;
  title: string;
  action?: () => void;
  href?: string;
  color?: string;
  size?: string;
  className?: string;
}

const Icon = ({
  icon,
  title,
  href = "",
  action,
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
      <Link
        to={href}
        onClick={action}
        className={
          "ease-in-out duration-300 flex gap-2 p-2 items-center rounded-3xl light:bg-white light:hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 " +
          className
        }
      >
        <div>{icon}</div>
        <h3>{title}</h3>
      </Link>
    </IconContext.Provider>
  );
};

export default Icon;
