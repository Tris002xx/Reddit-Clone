const SubredditCard = () => {
  return (
    <div className="hidden lg:block max-w-100 bg-gray-100 p-2 rounded-xl">
      <div className="flex p-2 justify-between items-center">
        <h1 className="text-xl font-medium">r/cscareerquestions</h1>
        <button className="bg-green-900 text-white font-medium pt-2 pb-2 p-7 rounded-3xl">
          Join
        </button>
      </div>

      <div className="flex flex-col gap-2 p-2">
        <div>
          <h1 className="font-bold">Computer Science Career Questions</h1>
          <h2 className="text-gray-600">
            CSCareerQuestions is a community for those who are in the process of
            entering or are already part of the computer science field. Our goal
            is to help navigate and share challenges of the industry and
            strategies to be successful.
          </h2>
        </div>
        <div>
          <h2 className="text-gray-600">Created Mar 19, 2011</h2>
          <h2 className="text-gray-600">Public</h2>
        </div>
      </div>
    </div>
  );
};

export default SubredditCard;
