import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      
      <NavLink to="/" className="logo">
        YT AI
      </NavLink>

      <div className="links">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/analytics">Analytics</NavLink>
        <NavLink to="/chatbot">Chatbot</NavLink>
      </div>

      <NavLink to="/profile" className="profile-btn">
        Profile
      </NavLink>
    </div>
  );
}

export default Navbar;