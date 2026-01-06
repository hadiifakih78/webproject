import React from 'react';

export default function BookItem({ book, onAdd }) {
  return (
    <div className="book-item">
      <img src={book.cover} alt={book.title} className="book-cover" />
      <div className="book-meta">
        <h3>{book.title}</h3>
        <p className="author">{book.author}</p>
        <p className="desc">{book.description}</p>
        <div className="book-row">
          <strong>${book.price.toFixed(2)}</strong>
          <button onClick={() => onAdd(book)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
