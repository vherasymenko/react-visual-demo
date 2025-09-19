import React from "react";
import "./App.css";

export default function PostsPage({ posts }) {
  return (
    <div className="app">
      <h1>📚 Posts (from state)</h1>
      <div className="grid">
        {posts.slice(0, 5000).map((post) => (
          <div key={post.id} className="card">
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
