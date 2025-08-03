import React, { useState } from "react";

const PostForm: React.FC = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const handleSubmit = () => {
    console.log("You clicked");
  };
  return (
    <div className="flex flex-1 m-auto mt-2 flex-col overflow-y-auto max-w-180 p-4 gap-4">
      <div className="flex justify-between">
        <h1 className="font-bold text-2xl">Create post</h1>
        <h2 className="font-medium text-sm">Drafts</h2>
      </div>
      <button className="p-2 bg-gray-100 w-58">Select a community</button>

      <div className="flex gap-8 p-2">
        <h2 className="font-medium text-sm">Text</h2>
        <h2 className="font-medium text-sm">Images & Video</h2>
        <h2 className="font-medium text-sm">Link</h2>
        <h2 className="font-medium text-sm">Poll</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-2">
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title*"
            className="border-1 border-gray-200 p-2 rounded-2xl"
            required
          />

          <input
            type="text"
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Body text (optional)"
            className="border-1 border-gray-200 p-2 rounded-2xl"
            required
          />
        </div>

        <div className="flex gap-2 justify-end">
          <button className="bg-[#FF4500] hover:bg-orange-600 cursor-pointer text-white font-medium text-sm py-2 px-4 rounded-3xl transition-colors">
            Save Draft
          </button>
          <button className="bg-[#FF4500] hover:bg-orange-600 cursor-pointer text-white font-medium text-sm py-2 px-4 rounded-3xl transition-colors">
            Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
