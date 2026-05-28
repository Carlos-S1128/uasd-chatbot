/**
 * SERVICIO API
 * 
 * Módulo para comunicación con el backend del chatbot.
 * Maneja las peticiones HTTP y la gestión de errores.
 */

// URL del backend (configurable según entorno)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

/**
 * Envía un mensaje al chatbot y recibe la respuesta
 * 
 * @param {string} message - Mensaje del usuario
 * @param {Array} history - Historial de conversación
 * @returns {Promise<{response: string, source: string}>}
 */
export async function sendMessage(message, history = []) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout

    try {
        const response = await fetch(`${API_BASE_URL}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
                message, 
                history: history.slice(-10) // Solo enviar últimas 10 interacciones
            }),
            signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(
                errorData.response || 
                `Error del servidor: ${response.status} ${response.statusText}`
            );
        }

        const data = await response.json();
        return data;

    } catch (error) {
        clearTimeout(timeoutId);
        
        if (error.name === 'AbortError') {
            throw new Error('La solicitud tardó demasiado tiempo. Verifica tu conexión e inténtalo de nuevo.');
        }
        
        throw error;
    }
}

/**
 * Obtiene las preguntas sugeridas desde el backend
 * 
 * @returns {Promise<Array>} Lista de preguntas sugeridas
 */
export async function fetchSuggestedQuestions() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/suggested-questions`);
        
        if (!response.ok) {
            throw new Error('Error al cargar preguntas sugeridas');
        }
        
        const data = await response.json();
        return data.questions || [];

    } catch (error) {
        console.warn('No se pudieron cargar las preguntas sugeridas:', error.message);
        return [];
    }
}