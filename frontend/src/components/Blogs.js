
import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/blogs`);
      setBlogs(response.data);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  const likeBlog = async (id) => {
    try {
      const response = await axios.patch(
        `${API_URL}/api/blogs/like/${id}`
      );

      setBlogs((previousBlogs) =>
        previousBlogs.map((blog) =>
          blog._id === id ? response.data : blog
        )
      );
    } catch (error) {
      console.error("Error liking blog:", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <section className="section">
      <div className="container">
        <p className="section-subtitle">OUR JOURNAL</p>
        <h1 className="section-title">Explore Stories</h1>

        {loading ? (
          <p>Loading blogs...</p>
        ) : blogs.length === 0 ? (
          <p>No blogs published yet. Check back soon!</p>
        ) : (
          <div className="blog-grid">
            {blogs.map((blog) => (
              <article className="card blog-card" key={blog._id}>
                <p className="section-subtitle">{blog.date}</p>
                <h2>{blog.newTitle}</h2>
                <p>{blog.newContent}</p>

                <button
                  className="btn-primary"
                  onClick={() => likeBlog(blog._id)}
                >
                  ♡ Like ({blog.likes || 0})
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Blogs;
