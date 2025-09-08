import { useState, useEffect } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const removeFromCart = (id) => {
    const newCart = cart.filter((item, i) => i !== id);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  return (
    <div>
      <h2>Cart</h2>
      {cart.length === 0 && <p>No items in cart</p>}
      <ul>
        {cart.map((item, i) => (
          <li key={i}>
            {item.name} - ${item.price}
            <button onClick={() => removeFromCart(i)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
