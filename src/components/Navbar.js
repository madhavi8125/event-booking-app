import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link className={location.pathname === "/" ? "active" : ""} to="/">
        Home
      </Link>
      <Link className={location.pathname === "/bookings" ? "active" : ""} to="/bookings">
        Bookings
      </Link>
    </nav>
  );
}

export default Navbar;
