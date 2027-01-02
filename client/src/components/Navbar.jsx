import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <nav style={{ 
      display: "flex", 
      gap: 16, 
      justifyContent: "center", 
      padding: 16 
    }}>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      {user ? (
        <>
          <Link to="/new">New post</Link>
          <Link to="/my-posts">My posts</Link>
          <span>Hi, {user.name}</span>
          <button onClick={onLogout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      )}
    </nav>
  );
}
