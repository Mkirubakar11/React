import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const getNavClass = ({ isActive }) => {
    return isActive ? "nav-link active" : "nav-link";
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="logo">
          StudentHub
        </Link>

        <div className="nav-links">

          <NavLink to="/" className={getNavClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={getNavClass}>
            About
          </NavLink>

          <NavLink to="/services" className={getNavClass}>
            Services
          </NavLink>

          <NavLink to="/contact" className={getNavClass}>
            Contact
          </NavLink>

          <NavLink to="/students" className={getNavClass}>
            Students
          </NavLink>

        </div>

        <Link to="/login" className="login-button">
          Login
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;