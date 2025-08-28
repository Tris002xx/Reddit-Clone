import { FaLeftLong } from "react-icons/fa6";
import type { Post } from "../types/common";
import CommentForm from "./CommentForm";
import CommentsContainer from "./CommentsContainer";
import Icon from "./Icon";
import PostCard from "./PostCard";
import SubthreaditCard from "./SubthreaditCard";
import { useLoaderData, useNavigate } from "react-router";

interface PostContainerProps {
  post: Post;
}

const PostContainer = ({ post }: PostContainerProps) => {
  const data = useLoaderData().comments.data;
  console.log(data);
  const navigate = useNavigate();
  return (
    <div className="flex flex-1 p-2 justify-center overflow-y-auto">
      <div className="flex flex-col gap-4 p-2 w-full max-w-4xl">
        <Icon
          icon={<FaLeftLong />}
          title={"Go Back"}
          action={() => navigate(-1)}
        />
        <PostCard
          key={post.id}
          id={post.id}
          title={post.title}
          content={post.content}
          authorId={post.authorId}
          subthreadit={post.subthreadit}
          createdAt={post.createdAt}
          updatedAt={post.updatedAt}
          isPublished={post.isPublished}
          author={post.author}
          upvotes={post.upvotes}
          downvotes={post.downvotes}
        ></PostCard>
        <CommentForm></CommentForm>
        <CommentsContainer level={0} data={data}></CommentsContainer>
      </div>
      <SubthreaditCard
        subthreadit={{
          id: post.subthreadit.id,
          title: post.subthreadit.title,
          content: post.subthreadit.content,
          author: {
            id: 0,
            username: "",
            profilePictureUrl: undefined,
          },
          commentsCount: 0,
          isPinned: false,
          createdAt: post.createdAt,
          updatedAt: "",
        }}
      ></SubthreaditCard>
    </div>
  );
};

export default PostContainer;
