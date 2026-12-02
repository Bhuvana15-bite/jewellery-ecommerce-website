import Cart from "../components/Cart";

function CartPage({ cartItems, setCartItems }) {
  return (
    <div>
      
      <Cart
        cartItems={cartItems}
        setCartItems={setCartItems}
      />
    </div>
  );
}

export default CartPage;