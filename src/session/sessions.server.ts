import { createCookieSessionStorage } from "react-router";
import type { Post } from "../types/common";

type SessionData = {
    feed_session: {
        homeSubthreadit: {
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
    };
};

type SessionFlashData = {
    error: string;
};

const { getSession, commitSession, destroySession } =
    createCookieSessionStorage<SessionData, SessionFlashData>(
        {
            // a Cookie from `createCookie` or the CookieOptions to create one
            cookie: {
                name: "feed_session",

            },
        },
    );

export { getSession, commitSession, destroySession };