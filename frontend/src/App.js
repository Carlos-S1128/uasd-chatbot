/**
 * APLICACIÓN PRINCIPAL
 * 
 * Componente raíz que estructura la interfaz del Chatbot UASD.
 * Gestiona el estado global de la conversación y coordina
 * los componentes hijos.
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import './App.css';
import Header from './components/Header';
import ChatContainer from './components/ChatContainer';
import ChatInput from './components/ChatInput';
import SuggestedQuestions from './components/SuggestedQuestions';
import { sendMessage, fetchSuggestedQuestions } from './services/api';

function App() {
    // Estado de la conversación
    const [messages, setMessages] = useState([
        {
            id: 0,
            role: 'bot',
            text: '¡Hola! 👋 Soy el asistente virtual del Estatuto Orgánico de la UASD. Puedes preguntarme sobre la misión, estructura, gobierno, derechos y deberes establecidos en este documento. Selecciona una pregunta sugerida o escribe tu propia consulta.',
            timestamp: new Date().toISOString()
        }
    ]);
    
    // Estado de carga
    const [isLoading, setIsLoading] = useState(false);
    
    // Preguntas sugeridas
    const [suggestedQuestions, setSuggestedQuestions] = useState([]);
    
    // Referencia al contenedor de chat para auto-scroll
    const chatContainerRef = useRef(null);
    
    // Contador de mensajes para IDs únicos
    const messageIdRef = useRef(1);

    // Cargar preguntas sugeridas al iniciar
    useEffect(() => {
        const loadQuestions = async () => {
            try {
                const questions = await fetchSuggestedQuestions();
                setSuggestedQuestions(questions);
            } catch (error) {
                console.warn('No se pudieron cargar las preguntas sugeridas del servidor. Usando preguntas predefinidas.');
                setSuggestedQuestions(getDefaultQuestions());
            }
        };
        loadQuestions();
    }, []);

    // Auto-scroll al último mensaje
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    /**
     * Maneja el envío de un mensaje del usuario
     */
    const handleSendMessage = useCallback(async (text) => {
        if (!text.trim() || isLoading) return;

        const userMessage = {
            id: messageIdRef.current++,
            role: 'user',
            text: text.trim(),
            timestamp: new Date().toISOString()
        };

        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            // Construir historial para la API
            const history = messages
                .filter(m => m.role === 'user' || m.role === 'bot')
                .slice(-10)
                .map(m => ({
                    role: m.role === 'bot' ? 'assistant' : 'user',
                    text: m.text
                }));

            const result = await sendMessage(text.trim(), history);

            const botMessage = {
                id: messageIdRef.current++,
                role: 'bot',
                text: result.response,
                source: result.source,
                timestamp: new Date().toISOString()
            };

            setMessages(prev => [...prev, botMessage]);

        } catch (error) {
            console.error('Error al enviar mensaje:', error);
            
            const errorMessage = {
                id: messageIdRef.current++,
                role: 'bot',
                text: getErrorMessage(error),
                timestamp: new Date().toISOString(),
                isError: true
            };

            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [messages, isLoading]);

    return (
        <div className="app">
            <Header />
            <main className="main-content">
                <div className="chat-wrapper">
                    <ChatContainer
                        ref={chatContainerRef}
                        messages={messages}
                        isLoading={isLoading}
                    />
                    <div className="input-area">
                        <SuggestedQuestions
                            questions={suggestedQuestions}
                            onSelect={handleSendMessage}
                            disabled={isLoading}
                        />
                        <ChatInput
                            onSend={handleSendMessage}
                            disabled={isLoading}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}

/**
 * Obtiene preguntas sugeridas por defecto (respaldo offline)
 */
function getDefaultQuestions() {
    return [
        { id: 1, category: 'Fundamentos', question: '¿Qué es la Universidad Autónoma de Santo Domingo?' },
        { id: 2, category: 'Fundamentos', question: '¿Cuál es la misión de la UASD?' },
        { id: 3, category: 'Fundamentos', question: '¿Cuáles son los fines de la Universidad?' },
        { id: 4, category: 'Fundamentos', question: '¿Cuáles son las funciones fundamentales de la UASD?' },
        { id: 5, category: 'Fundamentos', question: '¿Qué establece el Estatuto sobre la autonomía universitaria?' },
        { id: 6, category: 'Fundamentos', question: '¿Cuáles son los principios que orientan a la Universidad?' },
        { id: 7, category: 'Gobierno', question: '¿Cómo está organizada la Universidad?' },
        { id: 8, category: 'Gobierno', question: '¿Cuáles son los organismos de gobierno de la UASD?' },
        { id: 9, category: 'Gobierno', question: '¿Qué es el Claustro Mayor?' },
        { id: 10, category: 'Gobierno', question: '¿Qué es el Claustro Menor?' },
        { id: 11, category: 'Gobierno', question: '¿Qué es el Consejo Universitario?' },
        { id: 12, category: 'Gobierno', question: '¿Quiénes integran el Consejo Universitario?' },
        { id: 13, category: 'Gobierno', question: '¿Cuáles son las atribuciones del Consejo Universitario?' },
        { id: 14, category: 'Gobierno', question: '¿Cuáles son las funciones del Rector?' },
        { id: 15, category: 'Gobierno', question: '¿Cuáles son las funciones de los Vicerrectores?' },
        { id: 16, category: 'Académico', question: '¿Qué son las Facultades y cómo se organizan?' },
        { id: 17, category: 'Académico', question: '¿Qué son los Consejos Directivos de Facultad?' },
        { id: 18, category: 'Académico', question: '¿Cuáles son las funciones de los Decanos?' },
        { id: 19, category: 'Académico', question: '¿Qué son las Escuelas dentro de la UASD?' },
        { id: 20, category: 'Académico', question: '¿Cuáles son las funciones de los Directores de Escuela?' },
        { id: 21, category: 'Estructura', question: '¿Qué establece el Estatuto sobre los Recintos, Centros y Subcentros?' },
        { id: 22, category: 'Personal', question: '¿Qué establece el Estatuto sobre el personal docente?' },
        { id: 23, category: 'Personal', question: '¿Cuáles son los derechos del personal docente?' },
        { id: 24, category: 'Personal', question: '¿Cuáles son los deberes del personal docente?' },
        { id: 25, category: 'Estudiantes', question: '¿Qué establece el Estatuto sobre los estudiantes?' },
        { id: 26, category: 'Estudiantes', question: '¿Cuáles son los derechos de los estudiantes?' },
        { id: 27, category: 'Estudiantes', question: '¿Cuáles son los deberes de los estudiantes?' },
        { id: 28, category: 'Estudiantes', question: '¿Qué establece el Estatuto sobre la representación estudiantil?' },
        { id: 29, category: 'Académico', question: '¿Qué establece el Estatuto sobre la investigación?' },
        { id: 30, category: 'Académico', question: '¿Qué establece el Estatuto sobre el postgrado?' },
        { id: 31, category: 'Académico', question: '¿Qué establece el Estatuto sobre la extensión universitaria?' },
        { id: 32, category: 'Institucional', question: '¿Qué establece el Estatuto sobre el bienestar universitario?' },
        { id: 33, category: 'Institucional', question: '¿Qué establece el Estatuto sobre el régimen disciplinario?' },
        { id: 34, category: 'Institucional', question: '¿Qué establece el Estatuto sobre el patrimonio universitario?' },
    ];
}

/**
 * Mensajes de error amigables según el tipo de error
 */
function getErrorMessage(error) {
    if (!navigator.onLine) {
        return '⚠️ No tienes conexión a Internet. Por favor, verifica tu conexión e inténtalo de nuevo.';
    }
    if (error.message?.includes('NetworkError') || error.message?.includes('Failed to fetch')) {
        return '⚠️ No se pudo conectar con el servidor. Verifica que el backend esté ejecutándose en http://localhost:5000';
    }
    if (error.message?.includes('500') || error.message?.includes('Internal Server Error')) {
        return '❌ Error interno del servidor. Por favor, verifica que la API key de Gemini esté configurada correctamente en el archivo .env del backend.';
    }
    if (error.message?.includes('429') || error.message?.includes('Too Many Requests')) {
        return '⏳ Se ha alcanzado el límite de consultas gratuitas de la API. Espera un momento e inténtalo de nuevo.';
    }
    return '❌ Ocurrió un error al procesar tu consulta. Por favor, inténtalo de nuevo.';
}

export default App;