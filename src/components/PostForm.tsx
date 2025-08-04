import React, { useEffect, useState } from "react";
import { Form, useActionData, useNavigate, useNavigation } from "react-router";
import { useAuth } from "../hooks/useAuth";
import SearchBar from "./SearchBar";

interface PostFormProps {
  defaultSubthreadit?: string;
}

const PostForm: React.FC<PostFormProps> = ({ defaultSubthreadit }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const actionData = useActionData() as
    | { error?: string; success?: boolean }
    | undefined;
  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/");
    }
  }, [isLoading, isAuthenticated, navigate]);
  return (
    <div className="flex flex-1 m-auto mt-2 flex-col overflow-y-auto max-w-180 p-4 gap-4">
      <div className="flex justify-between">
        <h1 className="font-bold text-2xl">Create post</h1>
        <h2 className="font-medium text-sm">Drafts</h2>
      </div>

      <Form method="post" className="space-y-4">
        <SearchBar defaultValue={defaultSubthreadit} />

        <div className="flex gap-8 p-2">
          <h2 className="font-medium text-sm">Text</h2>
          <h2 className="font-medium text-sm">Images & Video</h2>
          <h2 className="font-medium text-sm">Link</h2>
          <h2 className="font-medium text-sm">Poll</h2>
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            name="title"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title*"
            className="border-1 border-gray-200 p-2 rounded-2xl"
            required
          />

          <textarea
            name="content"
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Body text (optional)"
            className="border-1 border-gray-200 p-2 rounded-2xl min-h-32 resize-vertical"
            rows={4}
          />
        </div>

        {/* Display error if action returns one */}
        {actionData?.error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md">
            {actionData.error}
          </div>
        )}

        <div className="flex gap-2 justify-end">
          <button
            type="button"
            className="bg-[#FF4500] hover:bg-orange-600 cursor-pointer text-white font-medium text-sm py-2 px-4 rounded-3xl transition-colors"
            disabled={isSubmitting}
          >
            Save Draft
          </button>
          <button
            type="submit"
            className="bg-[#FF4500] hover:bg-orange-600 cursor-pointer text-white font-medium text-sm py-2 px-4 rounded-3xl transition-colors"
            disabled={isSubmitting || !title.trim()}
          >
            {isSubmitting ? "Posting..." : "Post"}
          </button>
        </div>
      </Form>
    </div>
  );
};

export default PostForm;
