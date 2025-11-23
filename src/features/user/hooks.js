import { useSelector } from "react-redux";

export function useUsers() {
    const response = useSelector((state) => state.user.items);

    return response;
}
