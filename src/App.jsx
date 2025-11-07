import React, { useState } from "react";
import ProductList from "./components/ProductList";
import AddProductForm from "./components/AddProductForm";
import Cart from "./components/Cart";
import TotalDisplay from "./components/TotalDisplay";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      image: "https://izzycooking.com/wp-content/uploads/2021/05/Chocolate-Sundae-683x1024.jpg",
      name: "Chocolate Sundae",
      category: "Sundae",
      price: 120,
      quantity: 3,
      description: "Rich chocolate ice cream with fudge and nuts",
    },
    {
      id: 2,
      image: "https://c8.alamy.com/comp/A5KJ2A/vanilla-ice-cream-cone-on-white-A5KJ2A.jpg",
      name: "Vanilla Cone",
      category: "Cone",
      price: 60,
      quantity: 6,
      description: "Classic vanilla flavor in a crispy cone",
    },
    {
      id: 3,
      image: "https://sugarfreesprinkles.com/wp-content/uploads/2021/05/keto-strawberry-icecream-10-scaled.jpg",
      name: "Strawberry Scoop",
      category: "Cup",
      price: 90,
      quantity: 2,
      description: "Fresh strawberry flavor with a creamy texture",
    },
  ]);

  const [cart, setCart] = useState([]);

  // Add to Cart
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, cartQty: item.cartQty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, cartQty: 1 }]);
    }
  };

  // Update Cart Quantity
  const updateCartQty = (id, change) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, cartQty: Math.max(item.cartQty + change, 0) }
            : item
        )
        .filter((item) => item.cartQty > 0)
    );
  };

  // Compute Totals
  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.cartQty, 0);

  // Update Product Quantity
  const updateQuantity = (id, change) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(p.quantity + change, 0) } : p
      )
    );
  };

  // Add New Product
  const addProduct = (newProduct) => {
    setProducts([...products, { ...newProduct, id: products.length + 1 }]);
  };

  return (
    <div className="container">
      <h1>🍦 Ice Cream Product Management</h1>
      <AddProductForm addProduct={addProduct} />
      <ProductList
        products={products}
        updateQuantity={updateQuantity}
        addToCart={addToCart}
      />
      <TotalDisplay total={totalValue} title="Total Value of All Products" />
      <Cart cart={cart} updateCartQty={updateCartQty} cartTotal={cartTotal} />
    </div>
  );
}