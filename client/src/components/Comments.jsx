import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export default function Comments({ post, user }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/comments/post/${post._id}`)
      .then((data) => setComments(data.comments))
      .catch((err) => setError(err.message));
  }, [post._id]);

  async function addComment(e) {
    e.preventDefault();
    setError("");
    try {
      const data = await api(`/comments/post/${post._id}`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ text }),
      });
      setComments((list) => [...list, data.comment]);
      setText("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeComment(id) {
    setError("");
    try {
      await api(`/comments/${id}`, { method: "DELETE", headers: authHeaders() });
      setComments((list) => list.filter((c) => c._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <h2>Comments ({comments.length})</h2>
      {comments.map((c) => (
        <p key={c._id}>
          <strong>{c.author?.name ?? "Unknown"}:</strong> {c.text}{" "}
          {user && (user.id === c.author?._id || user.id === post.author?._id) && (
            <button onClick={() => removeComment(c._id)}>Delete comment</button>
          )}
        </p>
      ))}
      {user ? (
        <form onSubmit={addComment}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment" maxLength={500} required />{" "}
          <button>Add</button>
        </form>
      ) : (
        <p><Link to="/login">Login</Link> to comment.</p>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
