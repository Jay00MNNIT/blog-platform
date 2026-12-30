import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";

export default function AuthPage({ mode, onAuth }) {
  const isSignup = mode === "signup";
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const body = Object.fromEntries(new FormData(e.target));
      const data = await api(`/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      onAuth(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>{isSignup ? "Signup" : "Login"}</h1>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, maxWidth: 320, margin: "0 auto" }}>
        {isSignup && <input name="name" placeholder="Name" required />}
        <input name="email" type="email" placeholder="Email" required />
        <div style={{ position: "relative"}}>
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            minLength={isSignup ? 8 : undefined}
            required
            style={{ width: "100%", paddingRight: 44}}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            style={{ 
              position: "absolute", 
              right: 4, 
              top: "50%", 
              transform: "translateY(-50%)", 
              background: "none", 
              color: "inherit", 
              padding: "4px 8px"
            }}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>
        <button disabled={busy}>{busy ? "Please wait..." : isSignup ? "Create account" : "Login"}</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </main>
  );
}
