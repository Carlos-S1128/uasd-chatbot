/**
 * PREGUNTAS SUGERIDAS - Estatuto Orgánico de la UASD
 * 
 * Lista de preguntas preelaboradas basadas en los temas
 * establecidos en el Estatuto Orgánico, organizadas por categorías.
 */

function getSuggestedQuestions() {
    return [
        // Sobre la UASD y sus fundamentos
        { id: 1, category: 'Fundamentos', question: '¿Qué es la Universidad Autónoma de Santo Domingo?' },
        { id: 2, category: 'Fundamentos', question: '¿Cuál es la misión de la UASD?' },
        { id: 3, category: 'Fundamentos', question: '¿Cuáles son los fines de la Universidad?' },
        { id: 4, category: 'Fundamentos', question: '¿Cuáles son las funciones fundamentales de la UASD?' },
        { id: 5, category: 'Fundamentos', question: '¿Qué establece el Estatuto sobre la autonomía universitaria?' },
        { id: 6, category: 'Fundamentos', question: '¿Cuáles son los principios que orientan a la Universidad?' },

        // Organización y gobierno
        { id: 7, category: 'Gobierno', question: '¿Cómo está organizada la Universidad?' },
        { id: 8, category: 'Gobierno', question: '¿Cuáles son los organismos de gobierno de la UASD?' },
        { id: 9, category: 'Gobierno', question: '¿Qué es el Claustro Mayor?' },
        { id: 10, category: 'Gobierno', question: '¿Qué es el Claustro Menor?' },
        { id: 11, category: 'Gobierno', question: '¿Qué es el Consejo Universitario?' },
        { id: 12, category: 'Gobierno', question: '¿Quiénes integran el Consejo Universitario?' },
        { id: 13, category: 'Gobierno', question: '¿Cuáles son las atribuciones del Consejo Universitario?' },
        { id: 14, category: 'Gobierno', question: '¿Cuáles son las funciones del Rector?' },
        { id: 15, category: 'Gobierno', question: '¿Cuáles son las funciones de los Vicerrectores?' },

        // Facultades y Escuelas
        { id: 16, category: 'Académico', question: '¿Qué son las Facultades y cómo se organizan?' },
        { id: 17, category: 'Académico', question: '¿Qué son los Consejos Directivos de Facultad?' },
        { id: 18, category: 'Académico', question: '¿Cuáles son las funciones de los Decanos?' },
        { id: 19, category: 'Académico', question: '¿Qué son las Escuelas dentro de la UASD?' },
        { id: 20, category: 'Académico', question: '¿Cuáles son las funciones de los Directores de Escuela?' },

        // Recintos y Centros
        { id: 21, category: 'Estructura', question: '¿Qué establece el Estatuto sobre los Recintos, Centros y Subcentros Universitarios?' },

        // Personal Docente
        { id: 22, category: 'Personal', question: '¿Qué establece el Estatuto sobre el personal docente?' },
        { id: 23, category: 'Personal', question: '¿Cuáles son los derechos del personal docente?' },
        { id: 24, category: 'Personal', question: '¿Cuáles son los deberes del personal docente?' },

        // Estudiantes
        { id: 25, category: 'Estudiantes', question: '¿Qué establece el Estatuto sobre los estudiantes?' },
        { id: 26, category: 'Estudiantes', question: '¿Cuáles son los derechos de los estudiantes?' },
        { id: 27, category: 'Estudiantes', question: '¿Cuáles son los deberes de los estudiantes?' },
        { id: 28, category: 'Estudiantes', question: '¿Qué establece el Estatuto sobre la representación estudiantil?' },

        // Investigación, Postgrado y Extensión
        { id: 29, category: 'Académico', question: '¿Qué establece el Estatuto sobre la investigación?' },
        { id: 30, category: 'Académico', question: '¿Qué establece el Estatuto sobre el postgrado?' },
        { id: 31, category: 'Académico', question: '¿Qué establece el Estatuto sobre la extensión universitaria?' },

        // Bienestar, Disciplina y Patrimonio
        { id: 32, category: 'Institucional', question: '¿Qué establece el Estatuto sobre el bienestar universitario?' },
        { id: 33, category: 'Institucional', question: '¿Qué establece el Estatuto sobre el régimen disciplinario?' },
        { id: 34, category: 'Institucional', question: '¿Qué establece el Estatuto sobre el patrimonio universitario?' },
    ];
}

module.exports = { getSuggestedQuestions };