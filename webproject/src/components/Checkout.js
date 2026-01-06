import React from 'react';

export default function Checkout({ total, onClose, onConfirm }) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Checkout</h3>
        <p>Order total: <strong>${total.toFixed(2)}</strong></p>
        <div className="modal-actions">
          <button onClick={onConfirm}>Confirm Purchase</button>
          <button className="muted" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
