import React from "react";
import { Link } from "react-router-dom";
import Logo from '../Logo/Logo';
import { useAuth } from '../../auth/useAuth';

/**
 * Navbar component
 *
 * Renders the site navigation and authentication actions.
 * Shows Log in / Sign Up when the user is unauthenticated, and Log Out when authenticated.
 */
export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="relative z-10 flex items-center justify-between px-8 py-6">
      <div className="flex items-center space-x-7">
        {["Home", "Feature", "Blog", "Testimonials"].map((link, i) => (
          <a
            key={i}
            href="#"
            className={`text-gray-600 hover:text-black ${link === "Blog" ? "text-black font-medium" : ""}`}
          >
            {link}
          </a>
        ))}
      </div>
      <div className="flex absolute left-1/2 transform -translate-x-1/2">
      <Link to="/"> 
          <Logo variant="image" />
      </Link>
      </div>
        
      <div className="flex items-center space-x-4">
        {!isAuthenticated ? (
          <>
            <button className="text-black hover:text-gray-600">
              <Link to="/Signin">Log in</Link>
            </button>
            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full font-medium">
              <Link to="/Signup">Sign Up</Link>
            </button>
          </>
        ) : (
          <>
            <button className="text-black hover:text-gray-600" onClick={logout}>
              Log Out
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
