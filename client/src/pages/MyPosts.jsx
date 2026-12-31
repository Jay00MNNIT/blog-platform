import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";

export default function MyPosts() {
    const [posts, setPosts] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        api("/posts/mine", {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        })
            .then((data) => setPosts(data.posts))
            .catch((err) => setError(err.message));
    }, []);

    if (error) return <p>Error: {error}</p>;
    if (!posts) return <p>Loading...</p>;

    return (
        <main>
            <h1>My posts</h1>
            {posts.length === 0 && <p>No posts yet.</p>}
            {posts.map((post) => (
                <article key={post._id}>
                    <h2>
                        {post.status === "published" ? (
                            <Link to={`/posts/${post.slug}`}>{post.title}</Link>
                            ) : (post.title)
                        }
                    </h2>
                </article>
            ))}
        </main>
    );
}