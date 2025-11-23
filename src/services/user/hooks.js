import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useUsers, actions } from "@/features/user";
import { getUsers } from "./services";

export function useFetchUsers() {
    const [isLoading, setIsLoading] = useState(true);
    const dispatch = useDispatch();

    const users = useUsers();

    useEffect(() => {
        (async () => {
            try {
                const users = await getUsers();

                dispatch(actions.setItems(users));
            } catch (error) {
                console.error("Failed to fetch users: ", error);
            } finally {
                setIsLoading(false);
            }
        })();
    }, [dispatch]);

    return { isLoading, users };
}
