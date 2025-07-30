import { FaArrowDown, FaArrowUp } from "react-icons/fa6";
import Icon from "./Icon";

const Post = () => {
  return (
    <div className="flex flex-col gap-2 p-2 max-w-240 hover:bg-gray-50 rounded-3xl">
      <div className="flex gap-2">
        <p>r/BCIT</p>
        <p>3 days ago</p>
      </div>
      <h1>Confirmation of graduation</h1>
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
          color="black"
          className="bg-gray-50"
        ></Icon>
        <Icon
          icon={<FaArrowDown />}
          title="1"
          href=""
          size="16"
          color="black"
          className="bg-gray-50"
        ></Icon>
      </div>
    </div>
  );
};

export default Post;
