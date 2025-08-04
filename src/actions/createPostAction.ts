import { redirect } from "react-router";

export interface PostFormData {
    title: string;
    content: string;
}

export const createPostAction = async ({ request }: { request: Request }) => {
    const formData = await request.formData();
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    // Validate form data
    if (!title) {
        return {
            error: "Title is required",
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
        const response = await fetch("http://localhost:3000/api/posts", {
            method: "POST",
            credentials: "include", // Include cookies for authentication
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                title,
                content: content || "", // Content is optional
                authorId,
                isPublished: true, // Assuming we want to publish immediately
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            return {
                error: errorData.message || "Failed to create post",
                success: false
            };
        }

        const result = await response.json();
        console.log("Post created successfully:", result);

        // Redirect to home page after successful post creation
        return redirect("/");

    } catch (error) {
        console.error("Error creating post:", error);
        return {
            error: "Network error occurred",
            success: false
        };
    }
};

export default createPostAction;
