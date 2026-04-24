import { mockBooks, mockQuotes, mockVocabulary } from '../data/mockData';

const DashboardPage = () => {
  const raw = localStorage.getItem('user_data');
  const ud = raw ? JSON.parse(raw) : { firstName: 'Reader' };

  const booksRead      = mockBooks.filter(b => b.status === 'completed').length;
  const inProgress     = mockBooks.filter(b => b.status === 'reading').length;
  const wordsCollected = mockVocabulary.length;

  const currentlyReading = mockBooks.filter(b => b.status === 'reading');
  const recentQuotes     = mockQuotes.slice(0, 3);
  const recentVocab      = mockVocabulary.slice(0, 4);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div>
      <div className="page-header">
        <h1 className="page-greeting">{greeting}, {ud.firstName}.</h1>
        <p className="page-subtitle">What are you reading today?</p>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <span className="stat-card-accent" style={{ background: 'var(--sage)' }} />
          <div className="stat-card-value">{booksRead}</div>
          <div className="stat-card-label">Books Read</div>
        </div>
        <div className="stat-card">
          <span className="stat-card-accent" style={{ background: 'var(--dusty-blue)' }} />
          <div className="stat-card-value">{inProgress}</div>
          <div className="stat-card-label">In Progress</div>
        </div>
        <div className="stat-card">
          <span className="stat-card-accent" style={{ background: 'var(--gold)' }} />
          <div className="stat-card-value">{wordsCollected}</div>
          <div className="stat-card-label">Words Collected</div>
        </div>
      </div>

      <h2 className="section-title">Currently Reading</h2>
      <div className="reading-cards">
        {currentlyReading.map(book => (
          <div key={book.id} className="reading-card">
            <div className="reading-card-spine" style={{ background: book.spineColor }} />
            <div className="reading-card-info">
              <div className="reading-card-title">{book.title}</div>
              <div className="reading-card-author">{book.author}</div>
              <div className="reading-card-progress-label">{book.progress}% complete</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${book.progress}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-panels">
        <div className="panel">
          <h3 className="panel-title">Recent Quotes</h3>
          {recentQuotes.map(q => (
            <div key={q.id} className="panel-quote-item">
              <p className="panel-quote-text">"{q.text}"</p>
              <p className="panel-quote-source">— {q.book}</p>
            </div>
          ))}
        </div>
        <div className="panel">
          <h3 className="panel-title">Recent Vocabulary</h3>
          {recentVocab.map(v => (
            <div key={v.id} className="panel-vocab-item">
              <div className="panel-vocab-word">{v.word}</div>
              <div className="panel-vocab-def">{v.definition}</div>
              <div className="panel-vocab-source">— {v.book}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
