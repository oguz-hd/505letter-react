import React from 'react';

const ContactPage = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Mesajınız alındı! Teşekkür ederiz.');
        e.target.reset();
    };

    return (
        <main className="container">
            <h1>İletişim</h1>
            
            <div className="contact-section">
                <div className="contact-info">
                    <div className="contact-item">
                        <h4>Email</h4>
                        <p>info@filmarsivi.com</p>
                    </div>
                    <div className="contact-item">
                        <h4>Telefon</h4>
                        <p>+90 (212) 123 45 67</p>
                    </div>
                    <div className="contact-item">
                        <h4>Adres</h4>
                        <p>İstanbul, Türkiye</p>
                    </div>
                </div>

                <form id="contact-form" className="comment-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="contact-name">Adınız Soyadınız *</label>
                        <input 
                            type="text" 
                            id="contact-name" 
                            name="name" 
                            required
                            placeholder="Adınızı ve soyadınızı girin"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-email">Email *</label>
                        <input 
                            type="email" 
                            id="contact-email" 
                            name="email" 
                            required
                            placeholder="Email adresinizi girin"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-subject">Konu *</label>
                        <input 
                            type="text" 
                            id="contact-subject" 
                            name="subject" 
                            required
                            placeholder="Mesaj konusunu girin"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-message">Mesajınız *</label>
                        <textarea 
                            id="contact-message" 
                            name="message" 
                            required
                            rows="6"
                            placeholder="Mesajınızı yazın..."
                        ></textarea>
                    </div>
                    <button type="submit" className="btn">Mesaj Gönder</button>
                </form>
            </div>
        </main>
    );
};

export default ContactPage;
