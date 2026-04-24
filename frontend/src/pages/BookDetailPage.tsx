import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockBooks, mockQuotes, mockVocabulary } from '../data/mockData';

type Tab = 'notes' | 'quotes' | 'vocabulary';

const BookDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('notes');
  const [isPublic, setIsPublic] = useState(false);

  const book = mockBooks.find(b => b.id === id);

  if (!book) {
    return (
      <div className="coming-soon">
        <h2 className="coming-soon-title">Book not found</h2>
        <button className="filter-tab" onClick={() => navigate('/books')}>← Back to Library</button>
      </div>
    );
  }

  const bookQuotes = mockQuotes.filter(q => q.book === book.title);
  const bookVocab  = mockVocabulary.filter(v => v.book === book.title);

  return (
    <div>
      <button className="back-btn" onClick={() => navigate('/books')}>← Back to Library</button>

      <div className="book-detail-header">
        <div className="book-detail-spine" style={{ background: book.spineColor }} />
        <div>
          <h1 className="book-detail-title">{book.title}</h1>
          <p className="book-detail-author">{book.author}</p>
          <div>
            <span className={`status-badge badge-${book.status}`}>{book.status}</span>
            {book.status === 'completed' && book.rating && (
              <span className="star-rating" style={{ marginLeft: '0.75rem' }}>
                {'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)}
              </span>
            )}
          </div>
          <div className="book-detail-meta">
            {book.dateStarted && (
              <div className="meta-item">
                <span>Started</span>
                <strong>{book.dateStarted}</strong>
              </div>
            )}
            {book.dateFinished && (
              <div className="meta-item">
                <span>Finished</span>
                <strong>{book.dateFinished}</strong>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="detail-tabs">
        {(['notes', 'quotes', 'vocabulary'] as Tab[]).map(t => (
          <button
            key={t}
            className={`detail-tab${tab === t ? ' active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
            {t === 'quotes'     && bookQuotes.length > 0 && ` (${bookQuotes.length})`}
            {t === 'vocabulary' && bookVocab.length  > 0 && ` (${bookVocab.length})`}
          </button>
        ))}
      </div>

      {tab === 'notes' && (
        <div>
          <textarea
            className="review-area"
            placeholder="Write your thoughts, notes, or review here…"
            defaultValue={book.notes ?? ''}
          />
          <div className="toggle-row">
            <label className="toggle">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={e => setIsPublic(e.target.checked)}
              />
              <span className="toggle-slider" />
            </label>
            Make this review public
          </div>
        </div>
      )}

      {tab === 'quotes' && (
        bookQuotes.length > 0 ? (
          <div className="quotes-grid">
            {bookQuotes.map(q => (
              <div key={q.id} className="quote-card">
                <p className="quote-card-text">"{q.text}"</p>
                <p className="quote-card-source">— <span className="quote-card-book">{q.book}</span></p>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--taupe)', fontStyle: 'italic' }}>No quotes saved for this book yet.</p>
        )
      )}

      {tab === 'vocabulary' && (
        bookVocab.length > 0 ? (
          <div className="vocab-grid">
            {bookVocab.map(v => (
              <div key={v.id} className="vocab-card">
                <div className="vocab-word">{v.word}</div>
                <div className="vocab-definition">{v.definition}</div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--taupe)', fontStyle: 'italic' }}>No vocabulary words saved for this book yet.</p>
        )
      )}
    </div>
  );
};

export default BookDetailPage;
