// src/Components/Navbar.jsx
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gray-900 text-white">
      {/* Left side - Portfolio */}
      <h1 className="text-2xl font-bold">Portfolio</h1>

      {/* Right side - Nav links */}
      <div className="space-x-6">
        <Link to="/" className="hover:text-blue-400">
          Home
        </Link>
        <Link to="/about" className="hover:text-blue-400">
          About
        </Link>

        <Link to="/projects" className="hover:text-blue-400">
          Projects
        </Link>
        <Link to="/skills" className="hover:text-blue-400">
        Skills
        </Link>
        <Link to="/contact" className="hover:text-blue-400">
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
