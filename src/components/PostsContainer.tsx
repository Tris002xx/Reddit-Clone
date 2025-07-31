import CommentsContainer from "./CommentsContainer";
import PostCard from "./PostCard";
import SubredditCard from "./SubredditCard";

const PostsContainer = () => {
  return (
    // <div className="flex flex-col items-center gap-2 p-2 flex-1 overflow-y-auto">
    <div className="flex flex-1 justify-center overflow-y-auto">
      <div className="flex flex-col items-center gap-2 p-2">
        <PostCard></PostCard>
        <CommentsContainer level={0}></CommentsContainer>
      </div>
      <SubredditCard></SubredditCard>
    </div>
  );
};

export default PostsContainer;
