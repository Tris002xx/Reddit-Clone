import React from "react";
import { useLoaderData, useNavigate } from "react-router";

// Components
import { FaPlus } from "react-icons/fa";
import Dashboard from "../components/Dashboard";
import Icon from "../components/Icon";
import SubthreaditCard from "../components/SubthreaditCard";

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

interface SubthreaditData {
  subthreadit: {
    id: number;
    title: string;
    content: string;
    author: {
      id: number;
      username: string;
      profilePictureUrl?: string;
    };
    commentsCount: number;
    isPinned: boolean;
    createdAt: string;
    updatedAt: string;
  };
  posts: Post[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

const Subthreadit: React.FC = () => {
  const { subthreadit, posts, pagination } = useLoaderData() as SubthreaditData;
  const navigate = useNavigate();
  return (
    <>
      <div className="flex flex-col m-auto mt-2 items-center flex-1 max-w-300 p-4 h-screen">
        {/* Header */}
        <div className="flex w-full justify-between items-center mb-4 p-2 flex-shrink-0">
          <h1 className="text-2xl font-bold">t/{subthreadit.title}</h1>
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/submit/${subthreadit.title}`)}
              className="cursor-pointer"
            >
              <Icon
                icon={<FaPlus />}
                title="Create Post"
                href=""
                color="#FF4500"
              />
            </button>
            <button className="bg-[#FF4500] hover:bg-red-700 cursor-pointer text-white font-medium py-2 px-4 rounded-3xl transition-colors">
              Join
            </button>
          </div>
        </div>
        {/* Content */}
        <div className="flex w-full justify-between gap-10 flex-1 min-h-0">
          <div className="flex-1 overflow-y-auto pb-8">
            <Dashboard posts={posts} pagination={pagination} />
          </div>
          <div className="sticky top-0 self-start">
            <SubthreaditCard subthreadit={subthreadit} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Subthreadit;
