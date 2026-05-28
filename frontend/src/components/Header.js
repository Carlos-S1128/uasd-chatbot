import React from 'react';
import './Header.css';

function Header() {
    return (
        <header className="header">
            <div className="header-content">
                <div className="header-logo">
                    <span className="header-icon">🎓</span>
                    <div className="header-title">
                        <h1>Chatbot UASD</h1>
                        <p className="header-subtitle">Estatuto Orgánico</p>
                    </div>
                </div>
                <div className="header-info">
                    <span className="header-badge">IA • Gemini</span>
                </div>
            </div>
        </header>
    );
}

export default Header;