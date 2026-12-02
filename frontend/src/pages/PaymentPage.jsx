import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function PaymentPage({ setCartItems }) {
    const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const handlePayment = (e) => {
  e.preventDefault();

  setCartItems([]);

  navigate("/order-success");
};

  return (
    <div className="payment-container">
      <h1>Payment</h1>
      <p>Select your preferred payment method</p>

      <form onSubmit={handlePayment}>
        <div className="payment-option">
          <label>
            <input
              type="radio"
              value="COD"
              checked={paymentMethod === "COD"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>
        </div>

        <div className="payment-option">
          <label>
            <input
              type="radio"
              value="UPI"
              checked={paymentMethod === "UPI"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            UPI Payment
          </label>
        </div>
             <div className="payment-option">
          <label>
            <input
              type="radio"
              value="Card"
              checked={paymentMethod === "Card"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Credit / Debit Card
          </label>
        </div>

        <button type="submit">
          Place Order
        </button>
      </form>
    </div>
  );
}
export default PaymentPage;