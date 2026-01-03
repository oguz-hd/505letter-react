import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const Header = () => {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        if (e.key === 'Enter') {
            navigate(`/?search=${encodeURIComponent(query)}`);
        }
    };

    return (
        <header>
            <div className="header-top">
                <div className="header-top-content">
                    <div className="logo">505letter</div>
                    <div className="header-search">
                        <input 
                            type="text" 
                            id="header-search-input" 
                            placeholder="Film, tür veya oyuncu ara..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyPress={handleSearch}
                        />
                    </div>
                </div>
            </div>
            <nav className="nav-main">
                <div className="nav-main-content">
                    <ul className="nav-links">
                        <li><NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Ana Sayfa</NavLink></li>
                        <li><NavLink to="/popular" className={({ isActive }) => isActive ? 'active' : ''}>Popüler Filmler</NavLink></li>
                        <li><NavLink to="/latest" className={({ isActive }) => isActive ? 'active' : ''}>Son Çıkanlar</NavLink></li>
                        <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>İletişim</NavLink></li>
                    </ul>
                </div>
            </nav>
        </header>
    );
};

export default Header;
