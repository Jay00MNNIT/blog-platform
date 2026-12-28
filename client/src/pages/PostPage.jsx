import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Comments from "../components/Comments.jsx";
import { api } from "../api.js";

export default function PostPage({ user }) {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setPost(null);
    setError("");
    api(`/posts/${slug}`)
      .then((data) => !ignore && setPost(data.post))
      .catch((err) => !ignore && setError(err.message));
    return () => {
      ignore = true;
    };
  }, [slug]);

  async function handleDelete() {
    if (!window.confirm("Delete this post?")) return;
    try {
      await api(`/posts/${post._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (error) return <p>Error: {error}</p>;
  if (!post) return <p>Loading...</p>;

  return (
    <main>
      <Link to="/">Back to all posts</Link>
      <h1>{post.title}</h1>
      <p>
        By {post.author?.name ?? "Unknown"} on {new Date(post.createdAt).toLocaleDateString("en-IN")}
      </p>
      <p style={{ whiteSpace: "pre-wrap" }}>{post.content}</p>
      {post.tags.length > 0 && <p>Tags: {post.tags.join(", ")}</p>}
      {user && user.id === post.author?._id && (
        <p>
          <Link to={`/posts/${post.slug}/edit`}>Edit</Link>{" "}
          <button onClick={handleDelete}>Delete</button>
        </p>
      )}
      <Comments key={post._id} post={post} user={user} />
    </main>
  );
}
