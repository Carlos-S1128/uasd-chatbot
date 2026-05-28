/**
 * SERVICIO DE INTELIGENCIA ARTIFICIAL - Google Gemini
 * 
 * Implementa un sistema RAG (Retrieval-Augmented Generation) que:
 * 1. Recibe la pregunta del usuario
 * 2. Construye un prompt con el conocimiento del Estatuto Orgánico
 * 3. Consulta a Gemini para generar una respuesta fundamentada
 * 4. Verifica que la respuesta sea pertinente al Estatuto
 */

const { GoogleGenAI } = require('@google/genai');
const { getSystemPrompt } = require('./knowledgeBase');

// Inicializar el cliente de Gemini
const genAI = new GoogleGenAI({ 
    apiKey: process.env.GEMINI_API_KEY 
});

// Modelo a utilizar (gratuito, límite de ~1,500 consultas/día)
const MODEL = 'gemini-3.5-flash';

/**
 * Configuración de generación para respuestas precisas y concisas
 */
const GENERATION_CONFIG = {
    temperature: 0.3,        // Baja temperatura = más preciso y menos creativo
    maxOutputTokens: 600,    // Respuestas concisas pero completas
    topP: 0.8,
    topK: 40,
};

/**
 * Genera una respuesta fundamentada en el Estatuto Orgánico de la UASD
 * 
 * @param {string} userMessage - Pregunta del usuario
 * @param {Array} history - Historial de conversación [{role, text}]
 * @returns {Promise<{response: string, source: string}>}
 */
async function generateResponse(userMessage, history = []) {
    try {
        // 1. Obtener el prompt del sistema con el conocimiento del Estatuto
        const systemPrompt = getSystemPrompt();

        // 2. Construir el array de contenidos para Gemini (formato multi-turno)
        const contents = buildContents(systemPrompt, userMessage, history);

        // 3. Realizar la llamada a Gemini
        const result = await genAI.models.generateContent({
            model: MODEL,
            contents: contents,
            config: GENERATION_CONFIG,
        });

        // 4. Extraer y procesar la respuesta
        let responseText = '';
        if (result.candidates && result.candidates[0]?.content?.parts) {
            responseText = result.candidates[0].content.parts
                .map(part => part.text || '')
                .join('');
        }

        // 5. Si la respuesta está vacía, devolver mensaje por defecto
        if (!responseText || responseText.trim().length === 0) {
            return {
                response: 'Lo siento, no pude encontrar información específica sobre ese tema en el Estatuto Orgánico de la UASD. ¿Te gustaría que intente responder otra pregunta relacionada?',
                source: 'Sin respuesta del modelo'
            };
        }

        // 6. Post-procesamiento: limpiar la respuesta
        responseText = cleanResponse(responseText);

        // 7. Verificar pertinencia
        if (!isPertinent(responseText)) {
            return {
                response: 'Lo siento, tu pregunta no parece estar relacionada con el Estatuto Orgánico de la UASD. Por favor, formula una pregunta sobre la estructura, gobierno, funciones, derechos o deberes establecidos en dicho documento.',
                source: 'Fuera de alcance'
            };
        }

        return {
            response: responseText,
            source: 'Estatuto Orgánico de la UASD - Gemini AI'
        };

    } catch (error) {
        console.error('Error en Gemini API:', error.message);
        
        // Propagar errores específicos
        if (error.message.includes('API_KEY_INVALID') || error.message.includes('API key')) {
            throw new Error('API key inválida o no configurada');
        }
        if (error.message.includes('RESOURCE_EXHAUSTED') || error.message.includes('quota')) {
            throw new Error('quota exceeded');
        }
        if (error.message.includes('SAFETY')) {
            return {
                response: 'Lo siento, no puedo responder a esa pregunta. Por favor, formula una consulta relacionada con el Estatuto Orgánico de la UASD.',
                source: 'Filtro de seguridad'
            };
        }
        
        throw error;
    }
}

/**
 * Construye el array de contenidos para la API de Gemini
 * Incluye el contexto del Estatuto como instrucción del sistema
 */
function buildContents(systemPrompt, userMessage, history) {
    const contents = [];

    // Agregar contexto histórico (últimas 6 interacciones máximo)
    const recentHistory = history.slice(-6);
    
    for (const msg of recentHistory) {
        if (msg.role === 'user') {
            contents.push({
                role: 'user',
                parts: [{ text: msg.text }]
            });
        } else if (msg.role === 'model' || msg.role === 'assistant') {
            contents.push({
                role: 'model',
                parts: [{ text: msg.text }]
            });
        }
    }

    // Construir el mensaje actual con el prompt del sistema integrado
    const fullPrompt = `${systemPrompt}\n\n---\n\nCONSULTA DEL USUARIO:\n${userMessage}\n\nINSTRUCCIÓN: Responde ÚNICAMENTE con información contenida en el Estatuto Orgánico de la UASD. Si la pregunta no está relacionada con el Estatuto, indica amablemente que solo puedes responder sobre ese documento. Sé conciso, claro y cita los artículos cuando sea posible. NO inventes información que no aparezca en el Estatuto.`;

    contents.push({
        role: 'user',
        parts: [{ text: fullPrompt }]
    });

    return contents;
}

/**
 * Limpia la respuesta de artefactos y la formatea
 */
function cleanResponse(text) {
    return text
        .replace(/\[|\]/g, '')           // Quitar corchetes de formato
        .replace(/\*\*(.*?)\*\*/g, '$1') // Quitar negritas markdown
        .replace(/\*(.*?)\*/g, '$1')     // Quitar cursivas markdown
        .replace(/\n{3,}/g, '\n\n')      // Limitar saltos de línea múltiples
        .trim();
}

/**
 * Verifica que la respuesta sea pertinente al Estatuto Orgánico
 */
function isPertinent(text) {
    const lowerText = text.toLowerCase();
    
    // Palabras clave que indican pertinencia
    const keywords = [
        'estatuto', 'uasd', 'universidad', 'autónoma', 'santo domingo',
        'artículo', 'capítulo', 'claustro', 'consejo', 'rector', 'facultad',
        'escuela', 'docente', 'estudiante', 'investigación', 'extensión',
        'autonomía', 'gobierno', 'reglamento', 'norma', 'ley', 'académico',
        'enseñanza', 'matrícula', 'profesor', 'decanato', 'vicerrector',
        'patrimonio', 'bienestar', 'disciplina', 'postgrado', 'recinto'
    ];

    // Si contiene al menos una palabra clave, se considera pertinente
    const hasKeyword = keywords.some(keyword => lowerText.includes(keyword));
    
    // O si la respuesta indica que no puede responder (también es válida)
    const indicatesOutOfScope = 
        lowerText.includes('no puedo') ||
        lowerText.includes('no está relacionada') ||
        lowerText.includes('no tengo información') ||
        lowerText.includes('no corresponde');

    return hasKeyword || indicatesOutOfScope;
}

module.exports = { generateResponse };