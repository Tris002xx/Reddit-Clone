import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

export function useDivScrollRestoration(key: string) {
    const { pathname } = useLocation();
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        // restore last saved scroll position
        const saved = sessionStorage.getItem(`${key}:${pathname}`);
        if (saved) {
            el.scrollTop = parseInt(saved, 10);
        }

        // save on scroll
        const onScroll = () => {
            sessionStorage.setItem(`${key}:${pathname}`, String(el.scrollTop));
        };

        el.addEventListener("scroll", onScroll);
        return () => el.removeEventListener("scroll", onScroll);
    }, [pathname, key]);

    return ref;
}