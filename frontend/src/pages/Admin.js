import React, { useState } from "react";
import axios from "axios";

const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

function Admin() {
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await axios.post(`${API_URL}/api/blogs`, {
        newTitle,
        newContent,
        date: new Date().toLocaleDateString(),
        likes: 0,
      });

      setMessage("Blog published successfully!");
      setNewTitle("");
      setNewContent("");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to publish blog. Please try again."
      );
    }
  };

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "750px" }}>
        <p className="section-subtitle">SHARE YOUR THOUGHTS</p>
        <h1 className="section-title">Write a Blog</h1>

        <div className="card" style={{ padding: "30px" }}>
          <form onSubmit={handleSubmit}>
            <label>Blog Title</label>
            <input
              type="text"
              placeholder="Enter blog title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
            />

            <label>Blog Content</label>
            <textarea
              placeholder="Write your blog content..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              rows="8"
              required
            />

            <button type="submit" className="btn-primary">
              Publish Blog
            </button>
          </form>

          {message && <p style={{ marginTop: "20px" }}>{message}</p>}
        </div>
      </div>
    </section>
  );
}

export default Admin;