// src/store/useFeedStore.ts
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Subthreadit } from "../types/common";


interface FeedState {
    posts: Subthreadit;
    setPosts: (posts: Subthreadit) => void;
    scrollY: number;
    setScrollY: (y: number) => void;
}

export const useFeedStore = create<FeedState>()(
    persist(
        (set) => ({
            posts: {} as Subthreadit,
            setPosts: (posts: Subthreadit) => set({ posts }),
            scrollY: 0,
            setScrollY: (y) => set({ scrollY: y }),
        }),
        {
            name: "feed-storage", // stored in sessionStorage
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);

