import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import MovieCard from '../components/MovieCard';

function useQuery() {
    return new URLSearchParams(useLocation().search);
}

const HomePage = () => {
    const [allFilms, setAllFilms] = useState([]);
    const [filteredFilms, setFilteredFilms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const query = useQuery();

    useEffect(() => {
        const fetchFilms = async () => {
            try {
                const response = await fetch('/data/films.json');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                const uniqueFilms = [...new Map(data.map(film => [film.id, film])).values()];
                setAllFilms(uniqueFilms);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };

        fetchFilms();
    }, []);

    useEffect(() => {
        const searchQuery = query.get('search')?.toLowerCase().trim() || '';
        if (searchQuery) {
            const filtered = allFilms.filter(f =>
                (f.title || '').toLowerCase().includes(searchQuery) ||
                (Array.isArray(f.genre) && f.genre.some(g => (g || '').toLowerCase().includes(searchQuery))) ||
                (Array.isArray(f.cast) && f.cast.some(c => (c || '').toLowerCase().includes(searchQuery)))
            );
            setFilteredFilms(filtered);
        } else {
            setFilteredFilms(allFilms);
        }
    }, [query, allFilms]);

    return (
        <main className="container">
            <h1>Tüm Filmler</h1>
            <p className="page-subtitle">Film koleksiyonumuzdaki tüm filmler</p>
            
            <div id="films-container" className="films-grid">
                {loading && <p>Yükleniyor...</p>}
                {error && <div className="error-message">{error}</div>}
                {!loading && !error && filteredFilms.length === 0 && (
                    <div className="empty-state"><p>Film bulunamadı.</p></div>
                )}
                {filteredFilms.map(film => <MovieCard key={film.id} film={film} />)}
            </div>
        </main>
    );
};

export default HomePage;
