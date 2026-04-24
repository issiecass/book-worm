import { mockVocabulary } from '../data/mockData';

const VocabularyPage = () => {
  const letters = [...new Set(mockVocabulary.map(v => v.letter))].sort();

  return (
    <div>
      <div className="page-header">
        <h1 className="page-greeting">Vocabulary</h1>
        <p className="page-subtitle">{mockVocabulary.length} words collected</p>
      </div>

      {letters.map(letter => {
        const words = mockVocabulary.filter(v => v.letter === letter);
        return (
          <div key={letter}>
            <div className="vocab-section-letter">{letter}</div>
            <div className="vocab-grid">
              {words.map(v => (
                <div key={v.id} className="vocab-card">
                  <div className="vocab-word">{v.word}</div>
                  <div className="vocab-definition">{v.definition}</div>
                  <div className="vocab-source">from <em>{v.book}</em></div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default VocabularyPage;
