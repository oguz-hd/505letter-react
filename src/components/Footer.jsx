import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer>
            <div className="footer-content">
                <div className="footer-section">
                    <h3>505letter</h3>
                    <p>En sevdiğiniz filmleri keşfedin ve yorumlarınızı paylaşın. Geniş film koleksiyonumuzda aradığınızı bulun.</p>
                </div>
                <div className="footer-section">
                    <h3>Hızlı Linkler</h3>
                    <Link to="/">Ana Sayfa</Link>
                    <Link to="/popular">Popüler Filmler</Link>
                    <Link to="/latest">Son Çıkanlar</Link>
                    <Link to="/contact">İletişim</Link>
                </div>
                <div className="footer-section">
                    <h3>İletişim</h3>
                    <p>Email: info@505letter.com</p>
                    <p>Tel: +90 (212) 123 45 67</p>
                    <p>Adres: İstanbul, Türkiye</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2025 505letter. Tüm hakları saklıdır.</p>
                <div className="social-links">
                    <a href="#" title="Facebook">f</a>
                    <a href="#" title="Twitter">t</a>
                    <a href="#" title="Instagram">i</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
