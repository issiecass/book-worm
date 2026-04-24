import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockBooks } from '../data/mockData';

type Filter = 'all' | 'reading' | 'completed' | 'wishlist';

const MyBooksPage = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const navigate = useNavigate();

  const filtered = filter === 'all'
    ? mockBooks
    : mockBooks.filter(b => b.status === filter);

  const renderStars = (rating?: number) => {
    if (!rating) return null;
    return (
      <div className="star-rating" style={{ marginTop: '0.4rem' }}>
        {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
      </div>
    );
  };

  return (
    <div>
      <div className="books-header">
        <h1 className="page-greeting">My Library</h1>
        <button className="add-book-btn">+ Add Book</button>
      </div>

      <div className="filter-tabs">
        {(['all', 'reading', 'completed', 'wishlist'] as Filter[]).map(f => (
          <button
            key={f}
            className={`filter-tab${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="book-grid">
        {filtered.map(book => (
          <div
            key={book.id}
            className="book-card"
            onClick={() => navigate(`/books/${book.id}`)}
          >
            <div className="book-spine" style={{ background: book.spineColor }} />
            <div className="book-card-body">
              <div className="book-card-title">{book.title}</div>
              <div className="book-card-author">{book.author}</div>
              {book.status === 'reading' && (
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${book.progress}%` }} />
                </div>
              )}
              <span className={`status-badge badge-${book.status}`}>{book.status}</span>
              {book.status === 'completed' && renderStars(book.rating)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBooksPage;
