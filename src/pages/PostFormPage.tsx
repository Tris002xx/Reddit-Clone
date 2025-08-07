import React from "react";
import { useParams } from "react-router";
// import ProtectedRoute from "../components/ProtectedRoute";
import PostForm from "../components/PostForm";
import ProtectedRoute from "../components/ProtectedRoute";

const PostFormPage: React.FC = () => {
  const { subthreaditName } = useParams<{ subthreaditName: string }>();

  return (
    <ProtectedRoute>
      <PostForm defaultSubthreadit={subthreaditName} />
    </ProtectedRoute>
  );
};

export default PostFormPage;
