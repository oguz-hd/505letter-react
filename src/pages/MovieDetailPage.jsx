import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const MovieDetailPage = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Yorum formu state'leri
    const [username, setUsername] = useState('');
    const [commentText, setCommentText] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const movieId = parseInt(id, 10);

                // Film detaylarını çek
                const filmsResponse = await fetch('/data/films.json');
                if (!filmsResponse.ok) throw new Error('Filmler yüklenemedi.');
                const filmsData = await filmsResponse.json();
                const currentMovie = filmsData.find(f => f.id === movieId);
                if (!currentMovie) throw new Error('Film bulunamadı.');
                setMovie(currentMovie);

                // Yorumları çek
                const commentsResponse = await fetch('/data/comments.json');
                if (!commentsResponse.ok) throw new Error('Yorumlar yüklenemedi.');
                const commentsData = await commentsResponse.json();
                setComments(commentsData.filter(c => c.movie_id === movieId));

            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (!username.trim() || !commentText.trim()) {
            alert('Lütfen kullanıcı adı ve yorum alanlarını doldurun.');
            return;
        }

        const newComment = {
            movie_id: parseInt(id, 10),
            username: username.trim(),
            comment: commentText.trim(),
            date: new Date().toISOString().split('T')[0]
        };

        // Yorumu state'e ekle
        setComments([newComment, ...comments]);

        // Formu temizle
        setUsername('');
        setCommentText('');
    };

    if (loading) return <main className="container"><p>Yükleniyor...</p></main>;
    if (error) return <main className="container"><div className="error-message">{error}</div></main>;
    if (!movie) return <main className="container"><div className="empty-state"><p>Film bulunamadı.</p></div></main>;

    return (
        <main className="container">
            <div className="movie-detail">
                <div id="movie-poster">
                    <img 
                        className="movie-poster-large" 
                        src={movie.poster || 'https://via.placeholder.com/300x450?text=No+Poster'} 
                        alt={movie.title} 
                        onError={(e) => { e.target.onerror = null; e.target.src='https://via.placeholder.com/300x450?text=No+Poster'; }}
                    />
                </div>

                <div className="movie-info">
                    <div className="movie-header">
                        <h1 id="movie-title">{movie.title}</h1>
                        <div className="movie-meta">
                            <span id="movie-year">{movie.year}</span>
                            <span id="movie-rating">★ {movie.rating}</span>
                        </div>
                        <div id="movie-genres" className="movie-genres">
                            {movie.genre.map(g => <span key={g} className="genre-tag">{g}</span>)}
                        </div>
                    </div>

                    <div className="movie-description-section">
                        <h3>Açıklama</h3>
                        <p id="movie-description" className="movie-description">{movie.description}</p>
                    </div>

                    <div className="movie-cast">
                        <h3>Oyuncular</h3>
                        <div id="movie-cast" className='cast-list'>
                            {movie.cast.map(a => <span key={a} className="cast-member">{a}</span>)}
                        </div>
                    </div>
                </div>
            </div>

            <div className="comments-section">
                <h2>Yorumlar</h2>
                
                <form id="comment-form" className="comment-form" onSubmit={handleCommentSubmit}>
                    <div className="form-group">
                        <label htmlFor="comment-username">Kullanıcı Adı</label>
                        <input 
                            type="text" 
                            id="comment-username" 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            placeholder="Adınızı girin"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="comment-text">Yorum</label>
                        <textarea 
                            id="comment-text" 
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            required
                            placeholder="Yorumunuzu yazın..."
                        ></textarea>
                    </div>
                    <button type="submit" className="btn">Yorum Ekle</button>
                </form>

                <div id="comments-list" className="comments-list">
                    {comments.length > 0 ? (
                        comments.map((c, index) => (
                            <div key={index} className="comment-item">
                                <div className="comment-header">
                                    <div className="comment-username">{c.username}</div>
                                    <div className="comment-date">{new Date(c.date).toLocaleDateString('tr-TR')}</div>
                                </div>
                                <div className="comment-text">{c.comment}</div>
                            </div>
                        ))
                    ) : (
                        <div className="empty-state"><p>Henüz yorum yapılmamış.</p></div>
                    )}
                </div>
            </div>
        </main>
    );
};

export default MovieDetailPage;
