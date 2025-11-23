import { useFetchUsers } from "@/services/user";

export default function UsersList() {
    const { isLoading, users } = useFetchUsers();

    return (
        <div className="px-2">
            <h1 className="text-4xl mb-4">User List</h1>

            {isLoading ? (
                <p>Loading...</p>
            ) : !users.length ? (
                <p>No data</p>
            ) : (
                <table className="border">
                    <thead>
                        <tr>
                            <th className="border p-1">index</th>
                            <th className="border p-1">name</th>
                            <th className="border p-1">email</th>
                            <th className="border p-1">phone</th>
                            <th className="border p-1">website</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            <tr key={user.id}>
                                <td className="border p-2">{index + 1}</td>
                                <td className="border p-2">{user.name}</td>
                                <td className="border p-2">{user.email}</td>
                                <td className="border p-2">{user.phone}</td>
                                <td className="border p-2">{user.website}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
