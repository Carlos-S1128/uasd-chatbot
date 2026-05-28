/**
 * SERVIDOR PRINCIPAL - Chatbot Inteligente UASD
 * 
 * Este servidor maneja las peticiones del frontend, procesa las consultas
 * mediante la API de Google Gemini y aplica un sistema RAG (Retrieval-Augmented
 * Generation) para fundamentar las respuestas en el Estatuto Orgánico de la UASD.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { generateResponse } = require('./services/geminiService');
const { getSuggestedQuestions } = require('./services/suggestedQuestions');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Verificación de API Key al iniciar
if (!process.env.GEMINI_API_KEY) {
    console.warn('⚠️  ADVERTENCIA: No se encontró GEMINI_API_KEY en las variables de entorno.');
    console.warn('   Crea un archivo .env con tu API key de Google AI Studio.');
    console.warn('   Obtén una key gratuita en: https://aistudio.google.com/apikey');
}

/**
 * Endpoint principal del chatbot
 * POST /api/chat
 * Recibe: { message: string, history?: Array<{role: string, text: string}> }
 * Retorna: { response: string, source: string }
 */
app.post('/api/chat', async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        // Validación de entrada
        if (!message || typeof message !== 'string' || message.trim().length === 0) {
            return res.status(400).json({ 
                error: 'El mensaje es requerido',
                response: 'Por favor, escribe una pregunta relacionada con el Estatuto Orgánico de la UASD.'
            });
        }

        // Limitar longitud de mensaje por seguridad
        const sanitizedMessage = message.trim().substring(0, 500);

        console.log(`📩 Consulta recibida: "${sanitizedMessage}"`);

        // Generar respuesta usando el servicio de Gemini con RAG
        const result = await generateResponse(sanitizedMessage, history);

        console.log(`✅ Respuesta generada (${result.response.length} caracteres)`);

        return res.json({
            response: result.response,
            source: result.source || 'Estatuto Orgánico de la UASD'
        });

    } catch (error) {
        console.error('❌ Error al procesar la consulta:', error.message);
        
        // Manejo de errores específicos
        if (error.message.includes('API key')) {
            return res.status(500).json({
                response: 'Error de configuración: La API key de Gemini no es válida. Por favor, verifica el archivo .env del servidor.',
                source: 'Error del sistema'
            });
        }
        
        if (error.message.includes('quota') || error.message.includes('rate')) {
            return res.status(429).json({
                response: 'Se ha alcanzado el límite de consultas gratuitas a la API de Gemini. Por favor, espera un momento e inténtalo de nuevo.',
                source: 'Límite de API'
            });
        }

        return res.status(500).json({
            response: 'Lo siento, ocurrió un error al procesar tu consulta. Por favor, inténtalo de nuevo en unos momentos.',
            source: 'Error del sistema'
        });
    }
});

/**
 * Endpoint para obtener preguntas sugeridas
 * GET /api/suggested-questions
 */
app.get('/api/suggested-questions', (req, res) => {
    const questions = getSuggestedQuestions();
    return res.json({ questions });
});

/**
 * Endpoint de verificación de salud del servidor
 * GET /api/health
 */
app.get('/api/health', (req, res) => {
    return res.json({ 
        status: 'ok', 
        service: 'UASD Chatbot API',
        version: '1.0.0',
        timestamp: new Date().toISOString()
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log('╔═══════════════════════════════════════════════════════╗');
    console.log('║  🎓 Chatbot Inteligente - Estatuto Orgánico UASD     ║');
    console.log(`║  Servidor corriendo en: http://localhost:${PORT}        ║`);
    console.log('║  Endpoint chat: POST /api/chat                       ║');
    console.log('╚═══════════════════════════════════════════════════════╝');
});