import { FaBirthdayCake, FaGlobe } from "react-icons/fa";
import formatDate from "../utils/formatDate";

interface SubthreaditCardProps {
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
}

const SubthreaditCard = ({ subthreadit }: SubthreaditCardProps) => {
  const displayData = subthreadit;

  return (
    <div className="hidden lg:block max-w-100 h-fit p-2 rounded-xl light:bg-gray-100 dark:bg-gray-700 ease-in-out duration-300">
      <div className="flex p-2 justify-between items-center">
        <h1 className="text-xl font-medium">t/{displayData.title}</h1>
        {/* <button className="bg-green-900 text-white font-medium pt-2 pb-2 p-7 rounded-3xl">
          Join
        </button> */}
      </div>
      <div className="flex flex-col gap-4 p-2">
        <div>
          <h1 className="font-bold">{displayData.title}</h1>
          <h2 className="text-gray-400">{displayData.content}</h2>
        </div>
        <div className="flex flex-col">
          <div className="flex gap-2 items-center">
            <FaBirthdayCake color="gray"></FaBirthdayCake>
            <h2 className="text-gray-400">
              Created {formatDate(displayData.createdAt)}
            </h2>
          </div>
          <div className="flex gap-2 items-center">
            <FaGlobe color="gray"></FaGlobe>
            <h2 className="text-gray-400">Public</h2>
          </div>
        </div>
        <div className="flex justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="font-bold">44K</h1>
            <h2 className="text-gray-400">roles to fill</h2>
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="font-bold">6</h1>
            <h2 className="text-gray-400">people to fill them</h2>
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="font-bold">Top 3%</h1>
            <h2 className="text-gray-400">Rank by size</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubthreaditCard;
