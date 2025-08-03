import { useEffect } from "react";
import { useLoaderData } from "react-router";

import PostCard from "./PostCard";

const Dashboard = () => {
  const data = useLoaderData() as {
    data: Array<{
      id: string;
      title: string;
      content: string;
      authorId: string;
      createdAt: string;
      updatedAt: string;
      isPublished: boolean;
      author: { id: string; username: string; profilePictureUrl: string };
      upvotes: Array<{ id: string }>;
      downvotes: Array<{ id: string }>;
    }>;
  };

  useEffect(() => {
    console.log("Loaded data:", data.data); // Only runs once per data change
  }, [data]);

  return (
    <div className="flex flex-1 justify-center overflow-y-auto">
      <div className="flex flex-col items-center gap-2 p-2">
        {data.data && data.data.length > 0 ? (
          data.data.map((post) => (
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
            />
          ))
        ) : (
          <div>No posts available</div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
