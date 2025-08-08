import type { Post } from './post';

export interface Subthreadit {
    homeSubthreadit?: {
        id: string;
        title: string;
        content: string;
        authorId: string;
        commentsCount: number;
        isPinned: boolean;
        createdAt: string;
        updatedAt: string;
    };

    subthreadit: {
        id: string;
        title: string;
        content: string;
        author: {
            id: number;
            username: string;
            profilePictureUrl?: string;
        };
        commentsCount: number;
        isPinned: boolean;
        createdAt: string;
        updatedAt: string;
    };
    posts: Post[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}