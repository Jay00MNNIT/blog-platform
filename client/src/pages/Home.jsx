import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../api.js";

const CATEGORIES = ["ALL", "Tech", "Travel", "Food", "Education"];

export default function Home() {
  const [params, setParams] = useSearchParams();
  const page = Math.max(Number(params.get("page")) || 1, 1);
  const q = params.get("q") || "";
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setData(null);
    setError("");
    api(`/posts?page=${page}&q=${encodeURIComponent(q)}`)
      .then((result) => !ignore && setData(result))
      .catch((err) => !ignore && setError(err.message));
    return () => {
      ignore = true;
    };
  }, [page, q]);

  const search = (text) => setParams(text ? { q: text } : {});

  return (
    <main className ="home">
      <header className="home-header">
        <h1>Latest posts</h1>
        <form onSubmit={(e) => { 
          e.preventDefault(); 
          search(e.target.q.value.trim()); 
        }}>
          <input 
            name="q" 
            key={q} 
            defaultValue={q} 
            placeholder="Search title or tag" 
          />{" "}
          <button>Search</button>
        </form>
      </header>
        
      <div className="chips">
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => search(c === "All" ? "" : c.toLowerCase())}>
            {c}
          </button>
        ))}
      </div>
         
      {error && <p role="alert">Error: {error}</p>}
      {!error && !data && <p>Loading...</p>}
      {data?.posts.length === 0 && <p>No posts found.</p>}

      <div className="grid">
        {data?.posts.map((post) => (
          <article className="card" key ={post._id}>
            {post.coverImage ? (
              <img src={post.coverImage} alt="" />
            ) : (
              <div className="placeholder">📝</div>
            )}
            <div className="card-body">
              <small>{post.tags[0] ?? "general"}</small>
              <h2><Link to={`/posts/${post.slug}`}>{post.title}</Link></h2>
              <p>{post.content.slice(0, 100)}</p>
              <small>
                {post.author?.name ?? "Unknown"} . {new Date(post.createdAt).toLocaleDateString("en-IN")}
              </small>
            </div>
          </article>
        ))}
      </div> 
          
      {data?.totalPages > 1 && (
        <nav>
          <button disabled={page <= 1} onClick={() => setParams({ q, page: page - 1})}>Previous</button>
          <span> Page {page} of {data.totalPages} </span>
          <button disabled={page >= data.totalPages} onClick={() => setParams({ q, page: page + 1})}>Next</button>
        </nav>
      )}
    </main>
  );
}
