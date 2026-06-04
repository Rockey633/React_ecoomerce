import "../css/navbar.css";
import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="nav">

      <h1>MINA</h1>

      {/*  icon */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/sustainability">Sustainability</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

    </div>
  );
}

export default Navbar;