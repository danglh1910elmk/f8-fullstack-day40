import { Link } from "react-router";
import styles from "./PostsList.module.css";
import { usePaginatedPosts } from "@/services/post";

export default function PostsList() {
    const { isLoading, totalPages, currentPage, posts } = usePaginatedPosts();

    const renderPagination = () => {
        return Array(totalPages)
            .fill()
            .map((_, index) => {
                const pageNum = index + 1;
                const isActive = pageNum === currentPage;

                return (
                    <li key={index}>
                        <Link
                            to={`?page=${pageNum}`}
                            className={`${
                                isActive ? styles.active : ""
                            } p-2.5 bg-gray-200`}
                        >
                            {pageNum}
                        </Link>
                    </li>
                );
            });
    };

    return (
        <div className="px-2">
            <h1 className="text-4xl mb-4">Post List</h1>

            {isLoading ? (
                <p>Loading...</p>
            ) : !posts.length ? (
                <p>No data</p>
            ) : (
                <table className="border">
                    <thead>
                        <tr>
                            <th className="border p-1">postId</th>
                            <th className="border p-1">userId</th>
                            <th className="border p-1">Title</th>
                            <th className="border p-1">Content</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map((post) => (
                            <tr key={post.id}>
                                <td className="border p-2">{post.id}</td>
                                <td className="border p-2">{post.userId}</td>
                                <td className="border p-2">{post.title}</td>
                                <td className="border p-2">{post.body}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <ul className="flex gap-4 justify-center py-6">
                {renderPagination()}
            </ul>
        </div>
    );
}
