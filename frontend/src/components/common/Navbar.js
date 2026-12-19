import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebase";

function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/login";
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/home" className="logo">
          The Blog
        </Link>

        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/blogs">Blogs</Link>

          {user && <Link to="/admin">Publish Blog</Link>}

          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup" className="btn-primary">
                Get Started
              </Link>
            </>
          ) : (
            <button className="btn-primary" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;