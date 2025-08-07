import React, { useEffect } from "react";
import PostCointainer from "../components/PostsContainer";
import { useLoaderData } from "react-router";
import type { Post } from "../types/common";

const PostPage: React.FC = () => {
  const data = useLoaderData() as {
    data: Post;
  };

  useEffect(() => console.log(data.data));
  return <PostCointainer post={data.data} />;
};

export default PostPage;
