import PostCard from "./PostCard";

const Dashboard = () => {
  return (
    <div className="flex flex-1 justify-center overflow-y-auto">
      <div className="flex flex-col items-center gap-2 p-2">
        <PostCard></PostCard>
        <PostCard></PostCard>
        <PostCard></PostCard>
        <PostCard></PostCard>
      </div>
    </div>
  );
};

export default Dashboard;
