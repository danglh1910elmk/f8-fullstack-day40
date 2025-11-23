import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router";
import { usePosts, actions } from "@/features/post";
import { getAllPosts, getPostsByPage } from "./services";

export function usePaginatedPosts() {
    const POSTS_PER_PAGE = 15;

    const [isLoading, setIsLoading] = useState(true);
    const [totalPages, setTotalPages] = useState(1);
    const [params] = useSearchParams();
    const dispatch = useDispatch();

    const currentPage = +params.get("page") || 1;

    const posts = usePosts();

    useEffect(() => {
        // calculate total pages
        (async () => {
            try {
                const allItems = await getAllPosts();

                setTotalPages(Math.ceil(allItems.length / POSTS_PER_PAGE));
            } catch (error) {
                console.error("Failed to fetch all posts: ", error);
            }
        })();
    }, []);

    useEffect(() => {
        (async () => {
            try {
                setIsLoading(true);

                // const start = POSTS_PER_PAGE * (currentPage - 1);

                // const posts = await httpRequest(
                //     `/posts?_start=${start}&_limit=${POSTS_PER_PAGE}`
                // );

                const posts = await getPostsByPage(currentPage, POSTS_PER_PAGE);

                dispatch(actions.setItems(posts));
            } catch (error) {
                console.error("Failed to fetch posts: ", error);
            } finally {
                setIsLoading(false);
            }
        })();
    }, [currentPage, dispatch]);

    return { isLoading, totalPages, currentPage, posts };
}
