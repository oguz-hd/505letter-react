import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PopularPage from './pages/PopularPage';
import LatestPage from './pages/LatestPage';
import ContactPage from './pages/ContactPage';
import MovieDetailPage from './pages/MovieDetailPage';
import './style.css';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/popular" element={<PopularPage />} />
        <Route path="/latest" element={<LatestPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/movie/:id" element={<MovieDetailPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
