import React from "react";
import { useParams } from "react-router";
// import ProtectedRoute from "../components/ProtectedRoute";
import PostForm from "../components/PostForm";

const PostFormPage: React.FC = () => {
  const { subthreaditName } = useParams<{ subthreaditName: string }>();

  return <PostForm defaultSubthreadit={subthreaditName} />;
};

export default PostFormPage;
