import React, { useState, useRef, useEffect } from 'react';
import './ChatInput.css';

function ChatInput({ onSend, disabled }) {
    const [input, setInput] = useState('');
    const inputRef = useRef(null);

    // Enfocar automáticamente el input al cargar
    useEffect(() => {
        if (inputRef.current && !disabled) {
            inputRef.current.focus();
        }
    }, [disabled]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() && !disabled) {
            onSend(input.trim());
            setInput('');
        }
    };

    const handleKeyPress = (e) => {
        // Enviar con Enter, nueva línea con Shift+Enter
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <form className="chat-input-form" onSubmit={handleSubmit}>
            <div className="input-wrapper">
                <textarea
                    ref={inputRef}
                    className="chat-textarea"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Escribe tu pregunta sobre el Estatuto Orgánico..."
                    rows="1"
                    disabled={disabled}
                    maxLength={500}
                />
                <button
                    type="submit"
                    className="send-button"
                    disabled={disabled || !input.trim()}
                    title="Enviar mensaje"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                </button>
            </div>
            <div className="input-footer">
                <span className="input-hint">
                    {disabled ? '⏳ Procesando...' : 'Presiona Enter para enviar • Shift+Enter para nueva línea'}
                </span>
                <span className="char-count">
                    {input.length}/500
                </span>
            </div>
        </form>
    );
}

export default ChatInput;