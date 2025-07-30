import Icon from "./Icon";

import { FaRegBell, FaPlus, FaReddit, FaRegMessage } from "react-icons/fa6";

const TopBar = () => {
  return (
    <nav className="flex p-2 items-center">
      <Icon icon={<FaReddit />} title="Threadit" href="" color="#FF4500" />
      <Icon icon={<FaRegMessage />} title="Message" href="" color="#FF4500" />
      <Icon icon={<FaPlus />} title="Create" href="" color="#FF4500" />
      <Icon icon={<FaRegBell />} title="Create" href="" color="#FF4500" />
    </nav>
  );
};

export default TopBar;
