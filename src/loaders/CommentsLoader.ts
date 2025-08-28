

const CommentsLoader = async (postId: string) => {
    const response = await fetch(`http://127.0.0.1:3000/api/posts/${postId}/comments`);

    if (!response.ok) {
        throw new Error("Failed to fetch comments");
    }

    console.log("Fetching comments from API");
    const items = await response.json();

    return items;
};

export default CommentsLoader;