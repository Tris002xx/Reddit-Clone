import CommentsContainer from "./CommentsContainer";
import PostCard from "./PostCard";

const PostsContainer = () => {
  return (
    <div className="flex flex-col items-center gap-2 p-2 flex-1 overflow-y-auto">
      <PostCard></PostCard>
      <CommentsContainer level={0}></CommentsContainer>
    </div>
  );
};

export default PostsContainer;
