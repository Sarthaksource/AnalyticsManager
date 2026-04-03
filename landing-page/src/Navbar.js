import { Link } from "react-router-dom";
import "./App.css";

function Navbar() {

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        Course Platform
      </Link>

      <div className="nav-buttons">

        <Link className="nav-link" to="/explore">
          Explore
        </Link>

        <Link className="nav-link" to="/enroll">
          Enroll
        </Link>

        <Link className="nav-link" to="/buy">
          Buy
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;