import { useState } from 'react';
import { mockQuotes } from '../data/mockData';
import type { Quote } from '../data/mockData';

const QuotesPage = () => {
  const [quotes, setQuotes] = useState<Quote[]>(mockQuotes);

  const toggleFavorite = (id: string) => {
    setQuotes(prev => prev.map(q => q.id === id ? { ...q, favorite: !q.favorite } : q));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-greeting">Quotes</h1>
        <p className="page-subtitle">{quotes.length} saved passages</p>
      </div>

      <div className="quotes-grid">
        {quotes.map(q => (
          <div key={q.id} className="quote-card">
            <div className="quote-card-actions">
              <button
                className={`icon-btn${q.favorite ? ' active' : ''}`}
                onClick={() => toggleFavorite(q.id)}
                title={q.favorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                {q.favorite ? '♥' : '♡'}
              </button>
              <button
                className="icon-btn"
                onClick={() => copyToClipboard(q.text)}
                title="Copy quote"
              >
                ⧉
              </button>
            </div>
            <p className="quote-card-text">"{q.text}"</p>
            <p className="quote-card-source">
              — <span className="quote-card-book">{q.book}</span>
              {', '}{q.author}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuotesPage;
