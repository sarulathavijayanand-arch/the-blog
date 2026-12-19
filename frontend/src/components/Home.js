
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <section className="section">
        <div className="container">
          <p className="section-subtitle">WELCOME TO THE BLOG</p>

          <h1 className="section-title">
            Stories, ideas &amp; inspiration.
          </h1>

          <p className="section-subtitle">
            A little space for thoughts, creativity and stories
            worth sharing.
          </p>

          <div style={{ marginTop: "30px" }}>
            <Link to="/blogs" className="btn-primary">
              Explore Blogs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
