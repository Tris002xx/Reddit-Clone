import React from "react";
import ProtectedRoute from "../components/ProtectedRoute";
import UserProfile from "../components/UserProfile";

const ProfilePage: React.FC = () => {
  return (
    <ProtectedRoute>
      <UserProfile />
    </ProtectedRoute>
  );
};

export default ProfilePage;
