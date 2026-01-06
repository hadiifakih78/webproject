import React from 'react';

export default function Cart({ items = [], onRemove, onUpdateQty, total }) {
  return (
    <div>
      <h2>Your Cart</h2>
      {items.length === 0 && <p className="empty">Cart is empty.</p>}
      <div className="cart-items">
        {items.map((it) => (
          <div className="cart-row" key={it.book.id}>
            <div className="cart-meta">
              <div className="cart-title">{it.book.title}</div>
              <div className="cart-author">{it.book.author}</div>
            </div>
            <div className="cart-controls">
              <input
                type="number"
                min="1"
                value={it.qty}
                onChange={(e) => onUpdateQty(it.book.id, Number(e.target.value))}
              />
              <div className="price">${(it.book.price * it.qty).toFixed(2)}</div>
              <button className="remove" onClick={() => onRemove(it.book.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <strong>Total: ${total.toFixed(2)}</strong>
      </div>
    </div>
  );
}
