import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../api.js";

export default function Home() {
  const [params, setParams] = useSearchParams();
  const page = Math.max(Number(params.get("page")) || 1, 1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setData(null);
    setError("");
    api(`/posts?page=${page}`)
      .then((result) => !ignore && setData(result))
      .catch((err) => !ignore && setError(err.message));
    return () => {
      ignore = true;
    };
  }, [page]);

  if (error) return <p>Error: {error}</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <main>
      <h1>Latest posts</h1>
      {data.posts.length === 0 && <p>No posts yet.</p>}
      {data.posts.map((post) => (
        <article key={post._id}>
          <h2>
            <Link to={`/posts/${post.slug}`}>{post.title}</Link>
          </h2>
          <p>By {post.author?.name ?? "Unknown"}</p>
          <p>{post.content.slice(0, 150)}</p>
        </article>
      ))}
      {data.totalPages > 1 && (
        <nav>
          <button disabled={page <= 1} onClick={() => setParams({ page: page - 1 })}>
            Previous
          </button>
          <span> Page {page} of {data.totalPages} </span>
          <button disabled={page >= data.totalPages} onClick={() => setParams({ page: page + 1 })}>
            Next
          </button>
        </nav>
      )}
    </main>
  );
}
