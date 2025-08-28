interface PostLoaderParams {
    params: {
        subthreaditName?: string;
        postId?: string;
    };
}

import CommentsLoader from "./CommentsLoader";

const SinglePostLoader = async ({ params }: PostLoaderParams) => {
    const { postId } = params;

    if (!postId) {
        throw new Error("Post ID is required");
    }

    const response = await fetch(`http://127.0.0.1:3000/api/posts/post/${postId}`);

    if (!response.ok) {
        throw new Error("Failed to fetch post");
    }

    const comments = await CommentsLoader(postId);


    const item = await response.json();
    return { ...item, comments };
};

export default SinglePostLoader;



