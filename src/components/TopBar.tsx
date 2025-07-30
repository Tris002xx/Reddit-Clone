import Icon from "./Icon";
import { useSideBar } from "../hooks/useSideBar";

import { FaPlus, FaReddit, FaRegBell, FaRegMessage } from "react-icons/fa6";
import { RxHamburgerMenu } from "react-icons/rx";

const TopBar = () => {
  const { showSideBar, setShowSideBar } = useSideBar();

  return (
    <nav className="sticky top-0 flex p-2 items-center border-b-1 border-gray-300 bg-white z-100">
      <button onClick={() => setShowSideBar(!showSideBar)}>
        <RxHamburgerMenu
          size={28}
          className="lg:hidden bg-white hover:bg-gray-100 rounded-2xl p-1"
        />
      </button>
      <Icon icon={<FaReddit />} title="Threadit" href="" color="#FF4500" />
      <Icon icon={<FaRegMessage />} title="Message" href="" color="#FF4500" />
      <Icon icon={<FaPlus />} title="Create" href="" color="#FF4500" />
      <Icon icon={<FaRegBell />} title="Inbox" href="" color="#FF4500" />
    </nav>
  );
};

export default TopBar;
