
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart({ cartItems, setCartItems }) {

  const getPrice = (price) =>
    Number(String(price).replace(/[^\d.]/g, "")) || 0;

  const total = cartItems.reduce(
    (sum, item) => sum + getPrice(item.price), 0
  );

  const removeItem = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };
  return (
    <div className="cart-page">
      <h1>My Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="cart-icon">🛍️</div>
          <h2>Your cart is empty</h2>
          <p>Discover beautiful jewellery from SINGAMREDDY.</p>
          <Link to="/" className="continue-btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-content">
          {cartItems.map((item, index) => (
            <div className="cart-item" key={index}>
              <div>
                <h3>{item.name}</h3>
                <p>₹{getPrice(item.price).toLocaleString("en-IN")}</p>
              </div>
                 <button onClick={() => removeItem(index)}>
                Remove
              </button>
            </div>
          ))}

          <h2>
            Total: ₹{total.toLocaleString("en-IN")}
          </h2>

          <Link to="/" className="continue-btn">
            Continue Shopping
          </Link>
          <Link to="/checkout" className="checkout-btn">
  Proceed to Checkout
</Link>
        </div>
      )}
    </div>
  );
}

export default Cart;