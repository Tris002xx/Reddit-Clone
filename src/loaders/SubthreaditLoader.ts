interface SubthreaditLoaderParams {
    params: {
        subthreaditName?: string;
    };
}

const SubthreaditLoader = async ({ params }: SubthreaditLoaderParams) => {
    const { subthreaditName } = params;

    try {
        if (subthreaditName) {
            // First fetch subthreadit by name to get its ID
            const subthreaditResponse = await fetch(`http://127.0.0.1:3000/api/subthreadits/${subthreaditName}`);

            if (!subthreaditResponse.ok) {
                throw new Error("Failed to fetch subthreadit");
            }

            const subthreaditData = await subthreaditResponse.json();
            const subthreadit = subthreaditData.data;

            // Then fetch posts using the subthreadit ID
            const postsResponse = await fetch(`http://127.0.0.1:3000/api/posts/subthreadit/${subthreadit.id}`);

            if (!postsResponse.ok) {
                throw new Error("Failed to fetch posts for subthreadit");
            }

            const postsData = await postsResponse.json();

            return {
                subthreadit: subthreadit,
                posts: postsData.data,
                pagination: postsData.pagination
            };
        } else {
            // Fetch all posts when no subthreaditId is provided
            const response = await fetch("http://127.0.0.1:3000/api/posts");

            if (!response.ok) {
                throw new Error("Failed to fetch posts");
            }

            const items = await response.json();
            return {
                subthreadit: null,
                posts: items.data,
                pagination: items.pagination
            };
        }
    } catch (error) {
        console.error("Dashboard loader error:", error);
        throw error;
    }
};

export default SubthreaditLoader;
