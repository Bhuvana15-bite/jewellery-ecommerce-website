import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CheckoutPage from "./pages/CheckoutPage";
import PaymentPage from "./pages/PaymentPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";

import "./App.css";

function App() {
  const [cartItems, setCartItems] = useState([]);
return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />
         <Route path="/" element={<LoginPage />} />

<Route
  path="/home"
  element={
    <HomePage
      cartItems={cartItems}
      setCartItems={setCartItems}
    />
  }
/>

        <Route path="/login" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />
        <Route
  path="/cart"
  element={
    <CartPage
      cartItems={cartItems}
      setCartItems={setCartItems}
    />
  }
/>
<Route
  path="/checkout"
  element={<CheckoutPage />}
/>
<Route
  path="/payment"
  element={
    <PaymentPage setCartItems={setCartItems} />
  }
/>
<Route
  path="/order-success"
  element={<OrderSuccessPage />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;