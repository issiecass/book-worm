import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './layout/AppLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import MyBooksPage from './pages/MyBooksPage';
import BookDetailPage from './pages/BookDetailPage';
import QuotesPage from './pages/QuotesPage';
import VocabularyPage from './pages/VocabularyPage';
import ReviewsPage from './pages/ReviewsPage';
import CommunityPage from './pages/CommunityPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route element={<AppLayout />}>
          <Route path="/home" element={<DashboardPage />} />
          <Route path="/books" element={<MyBooksPage />} />
          <Route path="/books/:id" element={<BookDetailPage />} />
          <Route path="/quotes" element={<QuotesPage />} />
          <Route path="/vocabulary" element={<VocabularyPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/community" element={<CommunityPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
