import React from 'react';
import './ChatMessage.css';

function ChatMessage({ message, isLast }) {
    const isUser = message.role === 'user';
    
    // Formatear el texto: convertir saltos de línea en <br>
    const formattedText = message.text.split('\n').map((line, i) => (
        <React.Fragment key={i}>
            {line}
            {i < message.text.split('\n').length - 1 && <br />}
        </React.Fragment>
    ));

    return (
        <div 
            className={`message-wrapper ${isUser ? 'user-message' : 'bot-message'} ${isLast ? 'last-message' : ''}`}
        >
            {/* Avatar */}
            <div className={`message-avatar ${isUser ? 'user-avatar' : 'bot-avatar'}`}>
                {isUser ? '👤' : '🎓'}
            </div>
            
            {/* Contenido del mensaje */}
            <div className="message-content">
                <div className={`message-bubble ${isUser ? 'user-bubble' : 'bot-bubble'} ${message.isError ? 'error-bubble' : ''}`}>
                    <div className="message-text">
                        {formattedText}
                    </div>
                </div>
                
                {/* Metadatos del mensaje */}
                <div className="message-meta">
                    {message.source && !isUser && (
                        <span className="message-source" title="Fuente de la información">
                            📄 {message.source}
                        </span>
                    )}
                    <span className="message-time">
                        {formatTime(message.timestamp)}
                    </span>
                </div>
            </div>
        </div>
    );
}

/**
 * Formatea la hora del mensaje
 */
function formatTime(timestamp) {
    try {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('es-DO', { 
            hour: '2-digit', 
            minute: '2-digit'
        });
    } catch {
        return '';
    }
}

export default ChatMessage;