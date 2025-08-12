// src/components/Navbar.tsx
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectTotalCount } from "../features/cart/cartSlice";

export default function Navbar() {
  const count = useSelector(selectTotalCount);
  const { pathname } = useLocation();

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">Advanced React Shop</Link>
        <nav className="nav-links">
          <Link to="/" className={pathname === "/" ? "active" : ""}>Home</Link>
          <Link to="/cart" className={pathname === "/cart" ? "active" : ""}>
            Cart {count > 0 && <span className="badge">{count}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
