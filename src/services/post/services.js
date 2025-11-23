import httpRequest from "@/utils/httpRequest";

export async function getAllPosts() {
    const response = await httpRequest("/posts");

    return response;
}

export async function getPostsByPage(page, postsPerPage) {
    const start = postsPerPage * (page - 1);

    const response = await httpRequest(
        `/posts?_start=${start}&_limit=${postsPerPage}`
    );

    return response;
}
