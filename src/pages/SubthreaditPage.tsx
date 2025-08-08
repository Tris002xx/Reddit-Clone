import { useLoaderData } from "react-router";
import SubthreaditContainer from "../components/SubthreaditContainer";
import type { Subthreadit } from "../types/common";

const SubthreaditPage = () => {
  const { subthreadit, posts, pagination } = useLoaderData() as Subthreadit;
  return (
    <SubthreaditContainer
      subthreadit={subthreadit}
      posts={posts}
      pagination={pagination}
    ></SubthreaditContainer>
  );
};

export default SubthreaditPage;
