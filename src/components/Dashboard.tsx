import { useEffect, useMemo } from "react";
import { useLoaderData } from "react-router";

import PostCard from "../components/PostCard";

interface Post {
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
}

interface DashboardProps {
  posts?: Post[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

const Dashboard = ({ posts: propsPosts }: DashboardProps) => {
  // Always call hooks at the top level
  const loaderData = useLoaderData() as {
    data?: Post[];
    posts?: Post[];
    pagination?: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  } | null;

  // Use useMemo to prevent unnecessary re-renders
  const posts = useMemo(() => {
    return propsPosts || loaderData?.posts || loaderData?.data || [];
  }, [propsPosts, loaderData]);

  useEffect(() => {
    console.log("Loaded dashboard data:", posts);
  }, [posts]);

  return (
    // <div className="flex flex-1 justify-center overflow-y-auto">
    <div className="flex flex-col gap-2 p-2">
      {posts && posts.length > 0 ? (
        posts.map((post: Post) => (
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
  );
};

export default Dashboard;
