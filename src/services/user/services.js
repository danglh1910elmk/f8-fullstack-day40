import httpRequest from "@/utils/httpRequest";

export async function getUsers() {
    const response = await httpRequest("/users");

    return response;
}
