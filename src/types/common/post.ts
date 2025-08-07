export interface Post {
    id: string;
    title: string;
    content: string;
    authorId: string;
    createdAt: string;
    updatedAt: string;
    isPublished: boolean;
    author: { id: string; username: string; profilePictureUrl: string };
    upvotes: Array<{ id: string }>;
    downvotes: Array<{ id: string }>;
}