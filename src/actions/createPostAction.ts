import { redirect } from "react-router";

export interface PostFormData {
    title: string;
    content: string;
}

export const createPostAction = async ({ request, params }: { request: Request, params?: { subthreaditName?: string } }) => {
    const formData = await request.formData();
    const subthreaditId = formData.get("subthreaditId") as string;
    const subthreaditTitle = formData.get("subthreaditTitle") as string;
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
                subthreaditId, // Use the subthreaditId from the form data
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
        // Use subthreaditTitle from form, or subthreaditName from params, or fallback to dashboard
        const redirectPath = subthreaditTitle || params?.subthreaditName || 'dashboard';
        return redirect(`/subthreadit/${redirectPath}`);

    } catch (error) {
        console.error("Error creating post:", error);
        return {
            error: "Network error occurred",
            success: false
        };
    }
};

export default createPostAction;
