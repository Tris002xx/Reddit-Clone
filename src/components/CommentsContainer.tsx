import { twMerge } from "tailwind-merge";
import Comment from "./Comment";

interface CommentsContainerProps {
  level?: number;
  maxDepth?: number;
  visible?: boolean;
}

const CommentsContainer = ({
  level = 0,
  maxDepth = 10,
  visible,
}: CommentsContainerProps) => {
  const shouldShowComments = level <= maxDepth;

  return shouldShowComments ? (
    <div
      className={twMerge(
        "flex flex-col gap-8 border-l-1 border-gray-300 p-2",
        visible && "hidden"
      )}
      style={{ marginLeft: `${level + 10}px` }}
    >
      <Comment level={level + 1} maxDepth={maxDepth} />
    </div>
  ) : null;
};

export default CommentsContainer;
