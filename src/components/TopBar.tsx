import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useSideBar } from "../hooks/useSideBar";
import Icon from "./Icon";
import LoginModal from "./LoginModal";
import { useTheme } from "../hooks/useTheme";

import {
  FaPlus,
  FaReddit,
  FaRegBell,
  FaRegMessage,
  FaUser,
} from "react-icons/fa6";
import { RxHamburgerMenu } from "react-icons/rx";

const TopBar = () => {
  const { osTheme, setTheme } = useTheme();
  const { showSideBar, setShowSideBar } = useSideBar();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleAuthAction = () => {
    if (isAuthenticated) {
      // Navigate to profile
      navigate("/profile");
    } else {
      // Show login modal
      setShowLoginModal(true);
    }
  };

  const handleLogout = async () => {
    await logout();
    // Stay on current page after logout
  };

  return (
    <>
      <nav className="ease-in-out duration-300 sticky top-0 flex p-2 items-center justify-between border-b-1 border-gray-300 z-100 light:bg-white dark:bg-gray-800">
        <div className="flex items-center">
          <button onClick={() => setShowSideBar(!showSideBar)}>
            <RxHamburgerMenu
              size={28}
              className="lg:hidden rounded-2xl p-1 light:bg-white light:hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700"
            />
          </button>
          <button onClick={() => navigate("/")} className="cursor-pointer">
            <Icon
              icon={<FaReddit />}
              title="Threadit"
              href="/"
              color="#FF4500"
            />
          </button>

          {isAuthenticated && (
            <>
              <Icon
                icon={<FaRegMessage />}
                title="Message"
                href=""
                color="#FF4500"
              />
              <button
                onClick={() => navigate("/submit")}
                className="cursor-pointer"
              >
                <Icon
                  icon={<FaPlus />}
                  title="Create"
                  href=""
                  color="#FF4500"
                />
              </button>
              <Icon
                icon={<FaRegBell />}
                title="Inbox"
                href=""
                color="#FF4500"
              />
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <button
                onClick={handleAuthAction}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 cursor-pointer text-gray-700 font-medium py-2 px-4 rounded-3xl transition-colors"
              >
                <FaUser size={16} />
                <span className="hidden sm:inline">{user?.username}</span>
              </button>
              <button
                onClick={handleLogout}
                className="bg-[#FF4500] hover:bg-red-700 cursor-pointer text-white font-medium py-2 px-4 rounded-3xl transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={handleAuthAction}
              className="bg-[#FF4500] hover:bg-orange-600 cursor-pointer text-white py-2 px-4 rounded-3xl transition-colors"
            >
              <h3>Log In</h3>
            </button>
          )}
          <div className="flex gap-2">
            <button onClick={() => setTheme("dark")}>Dark</button>
            <button onClick={() => setTheme("light")}>Light</button>
            <button onClick={() => setTheme(osTheme())}>Os System</button>
          </div>
        </div>
      </nav>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </>
  );
};

export default TopBar;
