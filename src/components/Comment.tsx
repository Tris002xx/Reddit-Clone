import {
  FaArrowDown,
  FaArrowUp,
  FaMinus,
  FaPlus,
  FaRProject,
} from "react-icons/fa6";
import CommentsContainer from "./CommentsContainer";
import Icon from "./Icon";
import { useState } from "react";

interface CommentProps {
  level?: number;
  maxDepth?: number;
}
const Comment = ({ level = 0, maxDepth = 5 }: CommentProps) => {
  const shouldShowReplies = level <= maxDepth;
  const [show, setShow] = useState(false);

  return (
    <div className="flex flex-col gap-2 p-2 max-w-240 rounded-3xl">
      <div className="flex gap-2 items-center">
        <Icon
          icon={<FaRProject />}
          title={"Trotsky29"}
          className="font-medium"
        ></Icon>
        <h2 className="text-gray-400">12h ago</h2>
      </div>

      <div className="p-2">
        <p>
          Not gonna lie. This entire subreddit makes IT seem like it’s a
          terrible career path. I don’t know if this is biased or not but… not
          looking positive that’s for sure.
        </p>
      </div>
      <div className="flex gap-2">
        <button onClick={() => setShow(!show)}>
          {show ? (
            <div className="border-1 border-black bg-white hover:bg-gray-100 rounded-2xl p-1">
              <FaPlus color="#FF4500" size="12" />
            </div>
          ) : (
            <div className="border-1 border-black bg-white hover:bg-gray-100 rounded-2xl p-1">
              <FaMinus color="#FF4500" size="12" />
            </div>
          )}
        </button>
        <Icon
          icon={<FaArrowUp />}
          title="1"
          href=""
          size="12"
          className="bg-gray-50"
        ></Icon>
        <Icon
          icon={<FaArrowDown />}
          title="1"
          href=""
          size="12"
          className="bg-gray-50"
        ></Icon>
      </div>

      {shouldShowReplies && (
        <CommentsContainer
          level={level + 1}
          maxDepth={maxDepth}
          visible={show}
        />
      )}
    </div>
  );
};

export default Comment;
