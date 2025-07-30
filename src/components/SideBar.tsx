import { useState } from "react";
import { type ReactElement } from "react";
import { twMerge } from "tailwind-merge";
import Icon from "./Icon";

// Icons
import { GoHome } from "react-icons/go";
import { CiMenuBurger } from "react-icons/ci";

interface SideBarLink {
  id: string;
  icon?: ReactElement;
  name: string;
}

interface SideBarSection {
  id: string;
  title?: string;
  links: SideBarLink[];
}

interface SideBarProps {
  className?: string;
  sections?: SideBarSection[];
}

const defaultSections: SideBarSection[] = [
  {
    id: "main",
    links: [
      { id: "1", icon: <GoHome />, name: "Home" },
      { id: "2", icon: <GoHome />, name: "Popular" },
      { id: "3", icon: <GoHome />, name: "Answers" },
      { id: "4", icon: <GoHome />, name: "Explore" },
      { id: "5", icon: <GoHome />, name: "All" },
    ],
  },
  {
    id: "custom",
    title: "CUSTOM FEEDS",
    links: [
      {
        id: "6",
        icon: <GoHome />,
        name: "Create a custom feed",
      },
    ],
  },
];

const SideBar = ({ className, sections = defaultSections }: SideBarProps) => {
  const [showSidebar, setShowSidebar] = useState(true);

  return (
    <>
      <nav
        className={twMerge(
          className,
          `hidden md:block relative transition-all border-r-1 border-gray-300 ease-in-out duration-300 h-screen md:overflow-y-auto`,
          showSidebar ? "md:w-[350px]" : "md:w-[20px]"
        )}
      >
        {sections.map((section) => (
          <ul
            className="border-b-1 border-gray-300 p-2 mt-2 mb-0 m-4 min-w-[200px]"
            key={section.id}
          >
            {section.title && (
              <span className="flex gap-4 pt-3 pb-3 pl-5 pr-35 hover:bg-gray-300">
                {section.title}
              </span>
            )}

            {section.links.map((link) =>
              link.icon ? (
                <Icon icon={link.icon} title={link.name} key={link.id}></Icon>
              ) : null
            )}
          </ul>
        ))}
      </nav>

      <button
        className="hidden md:block md:relative md:right-24 md:w-1 md:h-1 md:top-12"
        onClick={() => setShowSidebar((prev) => !prev)}
      >
        <CiMenuBurger size={28} className="border-1 border-black bg-white hover:bg-gray-100 rounded-2xl p-1"/>
      </button>
    </>
  );
};

export default SideBar;
