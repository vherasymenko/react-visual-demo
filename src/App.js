import React, { useEffect, useState } from "react";
import PostsPage from "./PostsPage";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const vtStateUrl = urlParams.get("vt_state_url");

    async function loadState() {
      if (vtStateUrl) {
        // беремо state.json з параметра
        const response = await fetch(vtStateUrl);
        const data = await response.json();
        setPosts(data);
        setLoading(false);
      } else {
        // fallback — реальний API
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();
        setPosts(data);
        setLoading(false);
      }
    }

    loadState();
  }, []);

  if (loading) return <p>Loading...</p>;
  return <PostsPage posts={posts} />;
}

export default App;
