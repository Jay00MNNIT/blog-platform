import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";

export default function CreatePost() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    if (!slug) return;
    api("/posts/mine", {
      headers: { 
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
    })
      .then((data) => {
        const found = data.posts.find((p) => p.slug === slug);
        if (found) 
          setPost(found);
        else 
          setError("Post not found");
      })
      .catch((err) => setError(err.message));
  });

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const form = Object.fromEntries(new FormData(e.target));
    const tags = form.tags.split(",").map((t) => t.trim()).filter(Boolean);
    try {
      await api(post ? `/posts/${post._id}` : "/posts", {
        method: post ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ ...form, tags }),
      });
      if (form.status === "published") {
        navigate(form.status === "published" ? "/" : "/my-posts");
      } else {
        e.target.reset();
        setError("Draft saved. It is not shown on the home page.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (slug && !post) 
    return <p>{error || "Loading..."}</p>;

  return (
    <main>
      <h1>{
            post ? "Edit post" : "New post"
          }
      </h1>
      <form 
        onSubmit={handleSubmit} 
        style={{ 
              display: "grid", 
              gap: 12, 
              maxWidth: 600,
              margin: "0 auto" 
              }}>
        <input 
          name="title" 
          defaultValue={post?.title} 
          placeholder="Title" 
          maxLength={150} required 
        />
        <select name="category"
                defaultValue={post?.category ?? "General"}>
          <option>General</option>
          <option>Tech</option>
          <option>Travel</option>
          <option>Food</option>
          <option>Education</option>
        </select>
        <input 
          name="coverImage" 
          type="url" 
          defaultValue={post?.coverImage} 
          placeholder="Cover image link (optional)" 
        />
        <textarea 
          name="content" 
          defaultValue={post?.content} 
          placeholder="Write your post..." rows={10} required 
        />
        <input 
          name="tags" 
          defaultValue={post?.tags.join(", ")}
          placeholder="Tags, separated by commas" 
        />
        <select 
          name="status" 
          defaultValue={post?.status ?? "published"}
        >
          <option value="published">
            Publish
          </option>
          <option value="draft">
            Save as draft
          </option>
        </select>
        <button disabled={busy}>
          {busy ? "Saving..." : "Save post"}
        </button>
      </form>
      {error && <p role="status">
        {error}
      </p>}
    </main>
  );
}
