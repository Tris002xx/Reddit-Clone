import React from "react";
import ProtectedRoute from "../components/ProtectedRoute";
import UserProfile from "../components/UserProfile";

const ProfilePage: React.FC = () => {
  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8">
        <UserProfile />
      </div>
    </ProtectedRoute>
  );
};

export default ProfilePage;
