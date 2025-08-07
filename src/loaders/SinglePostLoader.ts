interface PostLoaderParams {
    params: {
        subthreaditName?: string;
        postId?: string;
    };
}

const SinglePostLoader = async ({ params }: PostLoaderParams) => {
    const { postId } = params;

    if (!postId) {
        throw new Error("Post ID is required");
    }

    const response = await fetch(`http://127.0.0.1:3000/api/posts/post/${postId}`);

    if (!response.ok) {
        throw new Error("Failed to fetch post");
    }

    const item = await response.json();
    return item;
};

export default SinglePostLoader;



