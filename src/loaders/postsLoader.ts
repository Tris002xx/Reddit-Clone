const PostsLoader = async () => {
    const response = await fetch("http://127.0.0.1:3000/api/posts");

    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }

    const items = await response.json();
    return items;
};

export default PostsLoader;
