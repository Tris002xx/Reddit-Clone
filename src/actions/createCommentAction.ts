export interface CommentFormData {
    content: string;
}

export const createCommentAction = async ({ request }: { request: Request, params?: { subthreaditName?: string } }) => {
    const formData = await request.formData();
    const postId = request.url.split('/').pop() || '';
    const content = formData.get("content") as string;
    const parentCommentId = formData.get("parentCommentId") as string;

    // Validate form data
    if (!content) {
        return {
            error: "Content is required",
            success: false
        };
    }

    try {
        // First, get the current user profile to get the authorId
        const profileResponse = await fetch("http://localhost:3000/api/auth/profile", {
            method: "GET",
            credentials: "include", // Include cookies for authentication
        });

        if (!profileResponse.ok) {
            return {
                error: "Authentication required",
                success: false
            };
        }

        const profileData = await profileResponse.json();
        const authorId = profileData.data.id;

        // Create the post
        const response = await fetch("http://localhost:3000/api/comments", {
            method: "POST",
            credentials: "include", // Include cookies for authentication
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                parentCommentId,
                content,
                authorId,
                postId,
                isEdited: false,
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            return {
                error: errorData.message || "Failed to create comment",
                success: false
            };
        }

        const result = await response.json();
        console.log("Comment created successfully:", result);

        // Return success response - no redirect needed for comments
        return {
            success: true,
            data: result
        };

    } catch (error) {
        console.error("Error creating comment:", error);
        return {
            error: "Network error occurred",
            success: false
        };
    }
};

export default createCommentAction;
