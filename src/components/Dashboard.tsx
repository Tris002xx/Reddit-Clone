import { useEffect } from "react";
import { useLoaderData } from "react-router";

import PostCard from "../components/PostCard";
import ProtectedRoute from "../components/ProtectedRoute";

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
    console.log("Loaded dashboard data:", data.data);
  }, [data]);

  return (
    <ProtectedRoute>
      <div className="flex flex-1 justify-center overflow-y-auto">
        <div className="flex flex-col items-center gap-2 p-2">
          <div className="w-full max-w-2xl mb-4 p-4 bg-blue-50 rounded-lg">
            <h1 className="text-2xl font-bold text-blue-900 mb-2">
              Your Dashboard
            </h1>
            <p className="text-blue-700">
              Welcome! This is your personalized dashboard.
            </p>
          </div>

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
              <h2 className="text-xl text-gray-600 mb-2">
                No posts in your dashboard
              </h2>
              <p className="text-gray-500">
                Your personalized content will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default Dashboard;
