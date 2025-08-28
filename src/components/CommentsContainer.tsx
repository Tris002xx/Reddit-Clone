import { twMerge } from "tailwind-merge";
import Comment from "./Comment";

interface CommentsContainerProps {
  level: number;
  visible?: boolean;
  data: CommentData[];
}

export interface CommentData {
  author: {
    id: string;
    username: string;
    profilePictureUrl: string | null;
  };
  authorId: string;
  content: string;
  createdAt: string;
  id: string;
  isEdited: boolean;
  parentCommentId: string | null;
  postId: string;
  replies: CommentData[];
  repliesCount: 0;
  updatedAt: string;
}

const CommentsContainer = ({
  level,
  visible,
  data,
}: CommentsContainerProps) => {
  return (
    <div
      className={twMerge(
        "flex flex-col gap-8 border-l-1 border-gray-300 p-2",
        visible && "hidden"
      )}
      style={{ marginLeft: `${level + 10}px` }}
    >
      {data.map((comment: CommentData) => (
        <Comment
          level={level + 1}
          key={comment.id}
          id={comment.id}
          content={comment.content}
          replies={comment.replies}
        ></Comment>
      ))}
    </div>
  );
};

export default CommentsContainer;
