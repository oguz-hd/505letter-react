import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';

const LatestPage = () => {
    const [films, setFilms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFilms = async () => {
            try {
                const response = await fetch('/data/films.json');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                const uniqueFilms = [...new Map(data.map(film => [film.id, film])).values()];
                const sortedFilms = uniqueFilms.sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
                setFilms(sortedFilms);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };

        fetchFilms();
    }, []);

    return (
        <main className="container">
            <h1>Son Çıkanlar</h1>
            <p className="page-subtitle">En yeni çıkan filmler</p>
            
            <div id="latest-films-container" className="films-grid">
                {loading && <p>Yükleniyor...</p>}
                {error && <div className="error-message">{error}</div>}
                {!loading && !error && films.length === 0 && (
                    <div className="empty-state"><p>Son çıkan film bulunamadı.</p></div>
                )}
                {films.map(film => <MovieCard key={film.id} film={film} />)}
            </div>
        </main>
    );
};

export default LatestPage;
