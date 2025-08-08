import { FaArrowDown, FaArrowUp, FaRProject } from "react-icons/fa6";
import { Link, useLocation } from "react-router";
import Icon from "./Icon";

interface PostcardProps {
  id: string;
  title: string;
  content: string;
  authorId: string;
  subthreadit: { id: string; title: string };
  createdAt: string;
  updatedAt: string;
  isPublished: boolean;
  author: { id: string; username: string; profilePictureUrl: string };
  upvotes: Array<{ id: string }>;
  downvotes: Array<{ id: string }>;
}

const PostCard = ({
  id,
  title,
  content,
  // authorId,
  subthreadit,
  createdAt,
  // updatedAt,
  // isPublished,
  author,
  upvotes,
  downvotes,
}: PostcardProps) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const postPath = `/subthreadit/${subthreadit.title}/${id}`;
  const isCurrentPost = currentPath === postPath;
  return (
    <>
      <hr className="text-gray-200" />
      <div className="ease-in-out duration-300 flex flex-col gap-2 p-2 w-full rounded-3xl light:bg-white light:hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700">
        <div className="flex gap-2 items-center">
          <Icon
            icon={<FaRProject />}
            title={`t/${subthreadit.title}`}
            href={`/subthreadit/${subthreadit.title}`}
            className="font-medium"
          ></Icon>
          <Icon
            icon={<FaRProject />}
            title={`u/${author.username}`}
            className="font-medium"
          ></Icon>
          <h2 className="text-gray-400">{createdAt}</h2>
        </div>
        {isCurrentPost ? (
          <>
            <h1 className="text-2xl font-medium break-words">{title}</h1>
            <h2 className="break-words whitespace-pre-wrap">{content}</h2>
          </>
        ) : (
          <Link to={postPath}>
            <h1 className="text-2xl font-medium break-words">{title}</h1>
            <h2 className="break-words whitespace-pre-wrap">{content}</h2>
          </Link>
        )}
        <div className="flex gap-2">
          <Icon
            icon={<FaArrowUp />}
            title={upvotes.length.toString()}
            href=""
            size="16"
            className="bg-gray-50"
          ></Icon>
          <Icon
            icon={<FaArrowDown />}
            title={downvotes.length.toString()}
            href=""
            size="16"
            className="bg-gray-50"
          ></Icon>
        </div>
      </div>
    </>
  );
};

export default PostCard;
