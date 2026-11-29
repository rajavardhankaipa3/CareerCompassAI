
import { Link, NavLink } from "react-router-dom";
import { Compass, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand">
          <div className="brand-icon">
            <Compass size={26} />
          </div>

          <div>
            CareerCompass<span> AI</span>
          </div>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/assessment">
            Skill Assessment
          </NavLink>

          <NavLink to="/dashboard">
            Dashboard
          </NavLink>
        </nav>

        <Link to="/assessment" className="primary-btn">
          Get Started
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </header>
  );
}
