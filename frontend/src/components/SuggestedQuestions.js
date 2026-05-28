import React, { useState, useRef, useEffect } from 'react';
import './SuggestedQuestions.css';

function SuggestedQuestions({ questions, onSelect, disabled }) {
    const scrollRef = useRef(null);
    const [activeCategory, setActiveCategory] = useState('Todas');

    // Obtener categorías únicas
    const categories = ['Todas', ...new Set(questions.map(q => q.category))];

    // Filtrar preguntas por categoría
    const filteredQuestions = activeCategory === 'Todas'
        ? questions
        : questions.filter(q => q.category === activeCategory);

    return (
        <div className="suggested-questions">
            {/* Pestañas de categorías */}
            <div className="categories-tabs" ref={scrollRef}>
                {categories.map(category => (
                    <button
                        key={category}
                        className={`category-tab ${activeCategory === category ? 'active' : ''}`}
                        onClick={() => setActiveCategory(category)}
                        disabled={disabled}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Lista de preguntas */}
            <div className="questions-scroll">
                {filteredQuestions.map(q => (
                    <button
                        key={q.id}
                        className="question-chip"
                        onClick={() => onSelect(q.question)}
                        disabled={disabled}
                        title={`Pregunta sobre: ${q.category}`}
                    >
                        <span className="chip-category">{q.category}</span>
                        <span className="chip-text">{q.question}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SuggestedQuestions;