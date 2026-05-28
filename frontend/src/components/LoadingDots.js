import React from 'react';
import './LoadingDots.css';

function LoadingDots() {
    return (
        <div className="loading-dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="loading-text">Consultando el Estatuto...</span>
        </div>
    );
}

export default LoadingDots;