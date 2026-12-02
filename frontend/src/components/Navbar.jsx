import './Navbar.css';
import { ShoppingBag, Search } from 'lucide-react';
import { Link } from "react-router-dom";

function Navbar({ cartItems }) {
  return (
    <nav>
      <h1>SINGAMREDDY</h1>

      <div className="nav-links">
        <a href="#home">Home</a>
    <a href="#products">Collections</a> 
        <a href="#about">About</a>
        <a href="/contact">Contact</a>
        
        <Link to="/cart">
  <ShoppingBag size={20} />
  <span>({cartItems.length})</span>
</Link>
      </div>
    </nav>
  );
}

export default Navbar;