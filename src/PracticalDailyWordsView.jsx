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
            <div className="alphabet-card-visual" style={{ backgroundColor: '#ECFDF5' }}>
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
                    <Hand size={32} color="#10B981" />
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#10B981' }}>{displayTitle}</span>
                </div>
            </div>
            <span className="alphabet-card-label">{displayTitle}</span>
        </motion.div>
    );
};

const PracticalDailyWordsView = () => {
    const navigate = useNavigate();
    const words = [
        "water", "food", "drink", "help",
        "home", "school", "work", "play", "sleep"
    ];

    return (
        <div className="alphabet-detail-view">
            <header className="detail-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3>Daily Use Words</h3>
                <div style={{ width: 40 }}></div>
            </header>

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="detail-content"
                >
                    <div className="detail-intro">
                        <h2>Practical Signs</h2>
                        <p>Learn signs for common objects and actions</p>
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

export default PracticalDailyWordsView;
