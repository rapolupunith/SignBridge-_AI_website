import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Hand } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WordCard = ({ word }) => {
    const displayTitle = word.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const imageName = `word_${word.toLowerCase()}.png`;

    return (
        <motion.div
            className="alphabet-card"
            whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}
        >
            <div className="alphabet-card-visual" style={{ backgroundColor: '#EEF2FF' }}>
                <img
                    src={`/assets/${imageName}`}
                    alt={`Sign for ${displayTitle}`}
                    className="sign-image"
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                    }}
                />
                <div className="fallback-icon" style={{ display: 'none', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <Hand size={32} color="#6366F1" />
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#6366F1' }}>{displayTitle}</span>
                </div>
            </div>
            <span className="alphabet-card-label">{displayTitle}</span>
        </motion.div>
    );
};

const BasicConversationView = () => {
    const navigate = useNavigate();
    const words = [
        "hello", "yes", "no", "please",
        "sorry", "thank_you", "welcome", "good", "bad"
    ];

    return (
        <div className="alphabet-detail-view">
            <header className="detail-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3>Basic Conversation</h3>
                <div style={{ width: 40 }}></div>
            </header>

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="detail-content"
                >
                    <div className="detail-intro">
                        <h2>Common Phrases</h2>
                        <p>Master essential signs for basic daily interactions</p>
                    </div>

                    <div className="alphabet-grid">
                        {words.map(word => (
                            <WordCard key={word} word={word} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default BasicConversationView;
