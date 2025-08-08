import { useFeedStore } from "../store/useFeedStore";

const PostsLoader = async () => {

    const { posts, setPosts } = useFeedStore.getState();

    if (posts.homeSubthreadit && posts.posts.length > 0) {
        // Skip fetching, return cache
        console.log("Using cached posts");
        return {
            subthreadit: posts.homeSubthreadit,
            posts: posts.posts,
            pagination: posts.pagination
        };
    }

    const response = await fetch("http://127.0.0.1:3000/api/posts");

    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }

    console.log("Fetching posts from API");
    const items = await response.json();
    setPosts(items.data);

    return {
        subthreadit: items.data.homeSubthreadit,
        posts: items.data.posts,
        pagination: items.data.pagination
    };
};

export default PostsLoader;
