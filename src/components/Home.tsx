import React, { useEffect } from "react";
import { useLoaderData } from "react-router";

import PostCard from "./PostCard";

const Home: React.FC = () => {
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
    console.log("Loaded posts data:", data.data); // Only runs once per data change
  }, [data]);

  return (
    <div className="flex flex-1 justify-center overflow-y-auto">
      <div className="flex flex-col gap-2 p-2">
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
          <div className="text-center py-8">
            <h2 className="text-xl text-gray-600 mb-2">No posts yet</h2>
            <p className="text-gray-500">Be the first to share something!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
