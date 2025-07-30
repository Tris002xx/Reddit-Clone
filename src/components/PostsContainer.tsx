import Post from "./Post";

const PostsContainer = () => {
  return (
    <div className="flex flex-col items-center gap-2 p-2 flex-1">
      <Post></Post>
      <Post></Post>
      <Post></Post>
      <Post></Post>
    </div>
  );
};

export default PostsContainer;
