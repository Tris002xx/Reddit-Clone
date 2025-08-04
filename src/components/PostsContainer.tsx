import CommentsContainer from "./CommentsContainer";
// import PostCard from "./PostCard";
import SubthreaditCard from "./SubthreaditCard";

const PostContainer = () => {
  return (
    <div className="flex flex-1 justify-center overflow-y-auto">
      <div className="flex flex-col items-center gap-2 p-2">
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
