import './Products.css';
function Products({ setCartItems }) {
  return (
    <section id="products" className="products">
      <h2>Our Collections</h2>
      <p>Explore our beautiful jewellery collections.</p>
      <div className="product-container">
        <div className="product-card">
  <img
    src="https://images.unsplash.com/photo-1705326454924-f6777522b030?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    alt="Gold necklace"
  />
  <h3>Elegant Gold Necklace</h3>
  <p>₹2,499</p>
  <button onClick={() => setCartItems((items) => [...items, { name: 'Elegant Gold Necklace', price: 2499 }])}>
  Add to Cart
</button>
</div>
  <div className="product-card">
  <img
    src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908"
    alt="Gold earrings"
  />
  <h3>Beautiful Gold Earrings</h3>
  <p>₹1,499</p>
  <button onClick={() => setCartItems((items) => [...items, { name: 'Beautiful Gold Earrings', price: 1499 }])}>
  Add to Cart
</button>
</div>
  <div className="product-card">
  <img
    src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a"
    alt="Gold bracelet"
  />
  <h3>Classic Gold Bracelet</h3>
  <p>₹1,999</p>
  <button onClick={() => setCartItems((items) => [...items, { name: 'Classic Gold Bracelet', price: 1999 }])}>
  Add to Cart
</button>
</div>



<div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1600862754152-80a263dd564f?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Gold Pendant Necklace" />
  <h3>Gold Pendant Necklace</h3>
  <p>₹2,999</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Gold Pendant Necklace", price: 2999 }])}>Add to Cart</button>
</div><div className="product-card">
  <img src="https://images.unsplash.com/photo-1693212793204-bcea856c75fe?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Pearl Earrings" />
  <h3>Pearl Earrings</h3>
  <p>₹1,799</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Pearl Earrings", price: 1799 }])}>Add to Cart</button>
</div>

<div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1787769500047-913e2464bb03?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Gold Bracelet" />
  <h3>Elegant Gold Bracelet</h3>
  <p>₹2,499</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Elegant Gold Bracelet", price: 2499 }])}>Add to Cart</button>
</div>
<div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e" alt="Gold Ring" />
  <h3>Classic Gold Ring</h3>
  <p>₹1,499</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Classic Gold Ring", price: 1499 }])}>Add to Cart</button>
</div>

<div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Layered Necklace" />
  <h3>Layered Necklace</h3>
  <p>₹3,499</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Layered Necklace", price: 3499 }])}>Add to Cart</button>
</div><div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Gold Hoop Earrings" />
  <h3>Gold Hoop Earrings</h3>
  <p>₹1,299</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Gold Hoop Earrings", price: 1299 }])}>Add to Cart</button>
</div>

<div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1679156271456-d6068c543ee7?q=80&w=711&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Gold Bangles" />
  <h3>Traditional Gold Bangles</h3>
  <p>₹4,999</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Traditional Gold Bangles", price: 4999 }])}>Add to Cart</button>
</div><div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1603561596112-0a132b757442" alt="Diamond Ring" />
  <h3>Diamond Style Ring</h3>
  <p>₹2,799</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Diamond Style Ring", price: 2799 }])}>Add to Cart</button>
</div>

<div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1761222101900-9c9e34fac2ce?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Chain Bracelet" />
  <h3>Chain Bracelet</h3>
  <p>₹1,899</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Chain Bracelet", price: 1899 }])}>Add to Cart</button>
</div><div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1740416649851-e16cff7d4f9a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Temple Necklace" />
  <h3>Temple Style Necklace</h3>
  <p>₹5,999</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Temple Style Necklace", price: 5999 }])}>Add to Cart</button>
</div>

<div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1727990865600-91f8cb8b0168?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Stud Earrings" />
  <h3>Golden Stud Earrings</h3>
  <p>₹999</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Golden Stud Earrings", price: 999 }])}>Add to Cart</button>
</div><div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1584377334016-464803e03b80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Couple Rings" />
  <h3>Couple Rings</h3>
  <p>₹2,499</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Couple Rings", price: 2499 }])}>Add to Cart</button>
</div>

<div className="product-card new-product">
  <img src="https://plus.unsplash.com/premium_photo-1674255466849-b23fc5f5d3eb?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Pearl Necklace" />
  <h3>Pearl Necklace</h3>
  <p>₹3,299</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Pearl Necklace", price: 3299 }])}>Add to Cart</button>
</div>
<div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1708221235482-a6e2a807198f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Gold Bracelet Set" />
  <h3>Gold Bracelet Set</h3>
  <p>₹2,199</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Gold Bracelet Set", price: 2199 }])}>Add to Cart</button>
</div>

<div className="product-card new-product">
  <img src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0" alt="Designer Bangles" />
  <h3>Designer Bangles</h3>
  <p>₹3,999</p>
  <button onClick={() => setCartItems(items => [...items, { name: "Designer Bangles", price: 3999 }])}>Add to Cart</button>
</div>
</div>
    </section>
  );
}

export default Products;