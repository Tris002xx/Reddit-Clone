import { type ReactElement } from "react";
import { twMerge } from "tailwind-merge";
import { useSideBar } from "../hooks/useSideBar";
import Icon from "./Icon";

// Icons
import { FaTachometerAlt, FaUser } from "react-icons/fa";
import { GoHome } from "react-icons/go";
import { RxHamburgerMenu } from "react-icons/rx";

interface SideBarLink {
  id: string;
  icon?: ReactElement;
  name: string;
  href?: string; // Add href for navigation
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
      { id: "1", icon: <GoHome />, name: "Home", href: "/" },
      {
        id: "2",
        icon: <FaTachometerAlt />,
        name: "Dashboard",
        href: "/dashboard",
      },
      { id: "3", icon: <GoHome />, name: "Popular", href: "/popular" },
      { id: "4", icon: <GoHome />, name: "Explore", href: "/explore" },
    ],
  },
  {
    id: "auth",
    title: "ACCOUNT",
    links: [
      { id: "5", icon: <FaUser />, name: "Profile", href: "/profile" },
      { id: "6", icon: <GoHome />, name: "Settings", href: "/settings" },
    ],
  },
];

const SideBar = ({ className, sections = defaultSections }: SideBarProps) => {
  const { showSideBar, setShowSideBar } = useSideBar();

  return (
    <>
      {/* Mobile overlay backdrop */}
      {showSideBar && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setShowSideBar(false)}
        />
      )}

      <nav
        className={twMerge(
          className,
          // Mobile: fixed overlay, Desktop: normal sidebar
          "fixed lg:relative transition-all border-r-1 border-gray-300 ease-in-out duration-300 h-screen overflow-y-auto bg-white",
          // Mobile positioning and z-index
          "top-14 left-0 z-50 lg:z-auto lg:top-0",
          // Width and visibility logic
          showSideBar
            ? "w-[350px] translate-x-0"
            : "w-[350px] -translate-x-full lg:translate-x-0 lg:w-[20px]"
        )}
      >
        {showSideBar && (
          <>
            {sections.map((section) => (
              <ul
                className="border-b-1 border-gray-100 p-2 mt-2 mb-0 m-4 min-w-[200px]"
                key={section.id}
              >
                {section.title && (
                  <span className="flex gap-4 pt-3 pb-3 pl-5 pr-35 hover:bg-gray-100">
                    {section.title}
                  </span>
                )}

                {section.links.map((link) =>
                  link.icon ? (
                    <Icon
                      icon={link.icon}
                      title={link.name}
                      href={link.href || ""}
                      color="#FF4500"
                      key={link.id}
                    />
                  ) : null
                )}
              </ul>
            ))}
          </>
        )}
      </nav>

      <button
        // className="hidden lg:block lg:relative lg:right-16 lg:w-1 lg:h-1 lg:top-12"
        className="hidden lg:block lg:relative lg:right-4 lg:w-1 lg:h-1 lg:top-12"
        onClick={() => setShowSideBar(!showSideBar)}
      >
        <RxHamburgerMenu
          size={28}
          className="border-1 border-black bg-white hover:bg-gray-100 rounded-2xl p-1"
        />
      </button>
    </>
  );
};

export default SideBar;
