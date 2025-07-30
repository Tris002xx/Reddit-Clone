import Icon from "./Icon";

import { FaRegBell, FaPlus, FaReddit, FaRegMessage } from "react-icons/fa6";

const TopBar = () => {
  return (
    <nav className="flex p-2 items-center border-b-1 border-gray-300">
      <Icon icon={<FaReddit />} title="Threadit" href="" color="#FF4500" />
      <Icon icon={<FaRegMessage />} title="Message" href="" color="#FF4500" />
      <Icon icon={<FaPlus />} title="Create" href="" color="#FF4500" />
      <Icon icon={<FaRegBell />} title="Inbox" href="" color="#FF4500" />
    </nav>
  );
};

export default TopBar;
