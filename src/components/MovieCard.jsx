import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ film }) => {
    const { id, title, year, poster, rating, description, genre } = film;

    return (
        <Link to={`/movie/${id}`} className="film-card">
            <div className="film-poster-container">
                <img 
                    className="film-poster" 
                    src={poster || 'https://via.placeholder.com/200x300/1A1A1A/F8F6F1?text=No+Poster'} 
                    alt={title} 
                    loading="lazy" 
                    onError={(e) => { e.target.onerror = null; e.target.src='https://via.placeholder.com/200x300/1A1A1A/F8F6F1?text=No+Poster'; }}
                />
                <div className="film-rating-badge">{(rating ?? 0).toFixed(1)}</div>
            </div>
            <div className="film-info">
                <h3 className="film-title">{title}</h3>
                <div className="film-meta">
                    <span className="film-year">{year}</span>
                </div>
                <div className="film-description-preview">{description}</div>
                <div className="film-genres">
                    {genre?.slice(0, 3).map(g => <span key={g} className="film-genre-tag">{g}</span>)}
                    {genre?.length > 3 && <span className="film-genre-tag">+{genre.length - 3}</span>}
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;
