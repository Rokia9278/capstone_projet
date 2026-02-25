import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="header-container">
                <div className="logo-container">
                    <img
                        src="/logo.png"
                        alt="Little Lemon Logo"
                        className="logo"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://via.placeholder.com/150x50?text=Little+Lemon';
                        }}
                    />
                    <h1 className="restaurant-name">Little Lemon</h1>
                </div>

                <nav className="nav-menu" aria-label="Navigation principale">
                    <ul className="nav-list">
                        <li className="nav-item">
                            <a href="/" className="nav-link" aria-current="page">Accueil</a>
                        </li>
                        <li className="nav-item">
                            <a href="/menu" className="nav-link">Menu</a>
                        </li>
                        <li className="nav-item">
                            <a href="/bookings" className="nav-link active">Réservations</a>
                        </li>
                        <li className="nav-item">
                            <a href="/about" className="nav-link">À propos</a>
                        </li>
                        <li className="nav-item">
                            <a href="/contact" className="nav-link">Contact</a>
                        </li>
                    </ul>
                </nav>

                <div className="header-actions">
                    <button className="cart-button" aria-label="Panier">
                        <span className="cart-icon">🛒</span>
                        <span className="cart-count">0</span>
                    </button>
                    <button className="profile-button" aria-label="Profil">
                        <span className="profile-icon">👤</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;