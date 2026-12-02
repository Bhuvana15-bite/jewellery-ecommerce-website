import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Products from "../components/Products";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function HomePage({ cartItems, setCartItems }) {
  return (
    <div>
      <Navbar cartItems={cartItems} />
      <Hero />
      <Products setCartItems={setCartItems} />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default HomePage;