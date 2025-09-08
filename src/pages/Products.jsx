import { useState } from "react";
import "./Products.css"; 

const sampleProducts = [
  { id: 1, name: "Laptop", price: 70000, category: "Electronics", image: "https://tse2.mm.bing.net/th/id/OIP.Ir29KH8ifMH_oEOBLg6uYwHaHa?pid=Api&P=0&h=180" },
  { id: 2, name: "Shirt", price: 3000, category: "Clothing", image: "https://guysworld.in/wp-content/uploads/2019/03/8175jCE139L._UL1500_.jpg" },
  { id: 3, name: "Shoes", price: 2500, category: "Clothing", image: "https://tse3.mm.bing.net/th/id/OIP.9xYVcB8wCtzDwFAUphPfQwHaHi?pid=Api&P=0&h=180" },
  { id: 4, name: "Phone", price: 40000, category: "Electronics", image: "https://tse1.mm.bing.net/th/id/OIP.YVKqeZn6JCyr4clvDyiQ5AHaHa?pid=Api&P=0&h=180" },
  { id: 5, name: "Headphones", price: 5000, category: "Electronics", image: "https://tse4.mm.bing.net/th/id/OIP.OctJq06i6wIxTXsGBFIx9AHaHa?pid=Api&P=0&h=180" },
  { id: 6, name: "Jeans", price: 3500, category: "Clothing", image: "https://tse2.mm.bing.net/th/id/OIP.kAlalHUn9bxJIlyYP98hLQHaKq?pid=Api&P=0&h=180" },
  { id: 7, name: "Smartwatch", price: 8000, category: "Electronics", image: "https://tse4.mm.bing.net/th/id/OIP.vdg6G-Iqm44cFkNa1gxhyAHaHa?pid=Api&P=0&h=180" },
  { id: 8, name: "Jacket", price: 4000, category: "Clothing", image: "https://tse3.mm.bing.net/th/id/OIP.9c7qLgDo7sqwJOwLcTQcJAHaIt?pid=Api&P=0&h=180" },
];


export default function Products() {
  const [filter, setFilter] = useState("All");

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  };

  const filteredProducts =
    filter === "All"
      ? sampleProducts
      : sampleProducts.filter((p) => p.category === filter);

  return (
    <div className="products-container">
      <h2>Products</h2>
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
      </select>

      <ul className="products-list">
        {filteredProducts.map((p) => (
          <li key={p.id} className="product-card">
            <img src={p.image} alt={p.name} />
            <div className="product-name">{p.name}</div>
            <div className="product-price">{p.price}</div>
            <div className="product-category">{p.category}</div>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
