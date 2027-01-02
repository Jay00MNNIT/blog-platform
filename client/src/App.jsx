import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import CreatePost from "./pages/CreatePost.jsx";
import PostPage from "./pages/PostPage.jsx";
import Navbar from "./components/Navbar.jsx";
import MyPosts from "./pages/MyPosts.jsx";
import About from "./pages/About.jsx";

function loadUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

export default function App() {
  const [user, setUser] = useState(loadUser);

  function handleAuth({ token, user }) {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={user ? <CreatePost key="new" /> : <Navigate to="/login" replace />} />
        <Route path="/posts/:slug" element={<PostPage user={user} />} />
        <Route path="/posts/:slug/edit" element={user ? <CreatePost key="edit" /> : <Navigate to="/login" replace />} />
        <Route path="/login" element={<AuthPage key="login" mode="login" onAuth={handleAuth} />} />
        <Route path="/signup" element={<AuthPage key="signup" mode="signup" onAuth={handleAuth} />} />
        <Route path="/my-posts" element={user ? <MyPosts /> : <Navigate to="/login" replace />} />
        <Route path="/about" element={<About user={user} />} />
      </Routes>
    </>
  );
}
