import type { Post } from "../types/common";
import CommentForm from "./CommentForm";
import CommentsContainer from "./CommentsContainer";
import PostCard from "./PostCard";
import SubthreaditCard from "./SubthreaditCard";

interface PostContainerProps {
  post: Post;
}

const PostContainer = ({ post }: PostContainerProps) => {
  return (
    <div className="flex flex-1 p-2 justify-center overflow-y-auto">
      <div className="flex flex-col gap-4 p-2 w-full max-w-4xl">
        <PostCard
          key={post.id}
          id={post.id}
          title={post.title}
          content={post.content}
          authorId={post.authorId}
          createdAt={post.createdAt}
          updatedAt={post.updatedAt}
          isPublished={post.isPublished}
          author={post.author}
          upvotes={post.upvotes}
          downvotes={post.downvotes}
        ></PostCard>
        <CommentForm></CommentForm>
        <CommentsContainer level={0}></CommentsContainer>
      </div>
      <SubthreaditCard
        subthreadit={{
          id: 0,
          title: "",
          content: "",
          author: {
            id: 0,
            username: "",
            profilePictureUrl: undefined,
          },
          commentsCount: 0,
          isPinned: false,
          createdAt: "",
          updatedAt: "",
        }}
      ></SubthreaditCard>
    </div>
  );
};

export default PostContainer;
