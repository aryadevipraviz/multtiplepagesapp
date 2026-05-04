import { NavLink } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? "nav-link active text-warning fw-bold"
      : "nav-link text-white";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <a className="navbar-brand" href="/">MyApp</a>

      <div className="navbar-nav">
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
        <NavLink to="/users" className={linkClass}>
          Users
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;