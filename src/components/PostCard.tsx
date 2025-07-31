import { FaArrowDown, FaArrowUp, FaRProject } from "react-icons/fa6";
import Icon from "./Icon";

const PostCard = () => {
  return (
    <div className="flex flex-col gap-2 p-2 max-w-240 hover:bg-gray-50 rounded-3xl">
      <div className="flex gap-2 items-center">
        <Icon
          icon={<FaRProject />}
          title={"Trotsky29"}
          className="font-medium"
        ></Icon>
        <h2 className="text-gray-400">12h ago</h2>
      </div>
      <h1 className="text-2xl font-medium">Confirmation of graduation</h1>
      <h2>
        Hi does anybody know when we can get the confirmation of graduation from
        BCIT website in student self service. Will it be available there at the
        same time when the grade is released? Or it comes after. Anybody can
        share a specific timeline, thanks a lot.
      </h2>

      <div className="flex gap-2">
        <Icon
          icon={<FaArrowUp />}
          title="1"
          href=""
          size="16"
          className="bg-gray-50"
        ></Icon>
        <Icon
          icon={<FaArrowDown />}
          title="1"
          href=""
          size="16"
          className="bg-gray-50"
        ></Icon>
      </div>
    </div>
  );
};

export default PostCard;
