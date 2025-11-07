import React from "react";

export default function Cart({ cart, updateCartQty, cartTotal }) {
  return (
    <div className="cart">
      <h2>🛍️ Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>
                  ₱{item.price} x {item.cartQty} = ₱
                  {item.price * item.cartQty}
                </p>
              </div>
              <div className="btn-group">
                <button onClick={() => updateCartQty(item.id, -1)}>-</button>
                <button onClick={() => updateCartQty(item.id, 1)}>+</button>
              </div>
            </div>
          ))}
          <h3>Total Cart Value: ₱{cartTotal}</h3>
        </div>
      )}
    </div>
  );
}
