import React, { useState } from "react";
import ProductItem from "./ProductItem";

export default function ProductList({ products, updateQuantity, addToCart }) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filtered =
    filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <div>
      <h2>Product List</h2>
      <label>Filter by category: </label>
      <select onChange={(e) => setFilter(e.target.value)}>
        {categories.map((cat) => (
          <option key={cat}>{cat}</option>
        ))}
      </select>

      <div className="product-grid">
        {filtered.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            updateQuantity={updateQuantity}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}