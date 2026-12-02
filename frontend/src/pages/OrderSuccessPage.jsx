import React from "react";
import { Link } from "react-router-dom";

function OrderSuccessPage() {
  return (
    <div className="success-container">
      <div className="success-icon">✓</div>

      <h1>Order Placed Successfully!</h1>

      <p>
        Thank you for shopping with SINGAMREDDY Jewellery.
      </p>
      <h3>Your order has been confirmed.</h3>

      <p>
        We appreciate your trust in us.
      </p>

      <Link to="/" className="continue-btn">
        Continue Shopping
      </Link>
    </div>
  );
}

export default OrderSuccessPage;