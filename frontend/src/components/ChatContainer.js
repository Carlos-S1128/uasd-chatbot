/**
 * CONTENEDOR DE CHAT
 * 
 * Área principal donde se muestran los mensajes de la conversación.
 * Maneja el scroll automático y el estado de carga.
 */

import React, { forwardRef } from 'react';
import './ChatContainer.css';
import ChatMessage from './ChatMessage';
import LoadingDots from './LoadingDots';

const ChatContainer = forwardRef(({ messages, isLoading }, ref) => {
    return (
        <div className="chat-container" ref={ref}>
            <div className="messages-list">
                {messages.map((message, index) => (
                    <ChatMessage
                        key={message.id}
                        message={message}
                        isLast={index === messages.length - 1}
                    />
                ))}
                
                {/* Indicador de carga mientras el bot "escribe" */}
                {isLoading && (
                    <div className="loading-message">
                        <div className="loading-avatar">🎓</div>
                        <div className="loading-bubble">
                            <LoadingDots />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
});

ChatContainer.displayName = 'ChatContainer';

export default ChatContainer;