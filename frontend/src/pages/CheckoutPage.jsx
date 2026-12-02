import React from "react";
import { useNavigate } from "react-router-dom";

function CheckoutPage() {
    const navigate = useNavigate();
  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      <p>Complete your delivery details</p>

      <form
  className="checkout-form"
  onSubmit={(e) => {
    e.preventDefault();
    navigate("/payment");
  }}
>
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          required
        />
         <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          placeholder="Enter your phone number"
          required
        />

        <label>Delivery Address</label>
        <textarea
          placeholder="Enter your full address"
          required
        />
            <label>City</label>
        <input type="text" placeholder="Enter your city" required />

        <label>PIN Code</label>
        <input type="text" placeholder="Enter PIN code" required />

        <button type="submit">
          Continue to Payment
        </button>
      </form>
    </div>
  );
}

export default CheckoutPage;