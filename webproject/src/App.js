import React, { useState, useMemo, useEffect } from 'react';
import './App.css';
import BookList from './components/BookList';
import Cart from './components/Cart';
import booksData from './data/books';

function App() {
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
 

  const [books, setBooks] = useState(booksData);
  const [loadingBooks, setLoadingBooks] = useState(false);
  const [booksError, setBooksError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchBooks = async () => {
      setLoadingBooks(true);
      try {
        const res = await fetch('http://localhost:5000/api/books');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (mounted) setBooks(data);
      } catch (err) {
        console.warn('Could not fetch books from backend, using local data', err.message || err);
        if (mounted) setBooksError(err.message || String(err));
      } finally {
        if (mounted) setLoadingBooks(false);
      }
    };
    fetchBooks();
    return () => { mounted = false; };
  }, []);

  const refreshBooks = async () => {
    setBooksError(null);
    setLoadingBooks(true);
    try {
      const res = await fetch('http://localhost:5000/api/books');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      setBooksError(err.message || String(err));
    } finally {
      setLoadingBooks(false);
    }
  };

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        (b.description && b.description.toLowerCase().includes(q))
    );
  }, [query, books]);

  function addToCart(book) {
    setCart((prev) => {
      const found = prev.find((p) => p.book.id === book.id);
      if (found) {
        return prev.map((p) =>
          p.book.id === book.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { book, qty: 1 }];
    });
  }

  function removeFromCart(bookId) {
    setCart((prev) => prev.filter((p) => p.book.id !== bookId));
  }

  function updateQty(bookId, qty) {
    setCart((prev) =>
      prev
        .map((p) => (p.book.id === bookId ? { ...p, qty: Math.max(1, qty) } : p))
        .filter(Boolean)
    );
  }



  const total = cart.reduce((s, p) => s + p.book.price * p.qty, 0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Simple Online Bookstore</h1>
        <div className="search-row">
          <input
            placeholder="Search by title, author, or description"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="top-actions" style={{ marginTop: 10 }}>
          <button onClick={refreshBooks} style={{ marginRight: 6 }}>Refresh books</button>
        </div>
      </header>

      <main className="App-main">
        <section className="book-list">
          {loadingBooks && <div className="loading">Loading books from backend...</div>}
          {booksError && <div className="error">Failed to load books from backend: {booksError}. Showing local data.</div>}
          <BookList books={filteredBooks} onAdd={addToCart} />
        </section>

        <aside className="cart">
          <Cart
            items={cart}
            onRemove={removeFromCart}
            onUpdateQty={updateQty}
            total={total}
          />
        </aside>
      </main>


    </div>
  );
}

export default App;
