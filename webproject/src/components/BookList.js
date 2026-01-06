import React from 'react';
import BookItem from './BookItem';

export default function BookList({ books, onAdd }) {
  if (!books || books.length === 0) {
    return <div className="empty">No books found.</div>;
  }

  return (
    <div className="book-grid">
      {books.map((b) => (
        <BookItem key={b.id} book={b} onAdd={onAdd} />
      ))}
    </div>
  );
}
