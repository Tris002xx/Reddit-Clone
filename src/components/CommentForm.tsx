import { useState } from "react";
import { Form, useActionData, useNavigation } from "react-router";

interface CommentFormProps {
  id?: string;
}

export const CommentForm = ({ id }: CommentFormProps) => {
  const [content, setContent] = useState("");
  const actionData = useActionData() as
    | { error?: string; success?: boolean }
    | undefined;
  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="mt-4 p-2 rounded-lg w-full">
      <h3 className="text-lg font-medium mb-3">Add a comment</h3>
      <Form method="post" className="space-y-3">
        {id && (
          <textarea
            id="parentCommentId"
            name="parentCommentId"
            value={id}
            hidden
          />
        )}
        <textarea
          id="content"
          name="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What are your thoughts?"
          className="w-full border border-gray-300 rounded-lg p-3 min-h-24 resize-vertical focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* Display error if action returns one */}
        {actionData?.error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md">
            {actionData.error}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting || !content.trim()}
            className="bg-[#FF4500] hover:bg-orange-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            {isSubmitting ? "Commenting..." : "Comment"}
          </button>
        </div>
      </Form>
    </div>
  );
};

export default CommentForm;
