import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const AlphabetCard = ({ letter, type }) => {
    const isASL = type === 'ASL';
    const bgColor = isASL ? '#EEF2FF' : '#ECFDF5';
    const textColor = isASL ? '#6366F1' : '#10B981';
    const imageName = `${type.toLowerCase()}_${letter.toLowerCase()}.png`;

    return (
        <motion.div
            className="alphabet-card"
            whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}
        >
            <div className="alphabet-card-visual" style={{ backgroundColor: bgColor }}>
                <img
                    src={`/assets/${imageName}`}
                    alt={`${type} sign for ${letter}`}
                    className="sign-image"
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                    }}
                />
                <span style={{ color: textColor, display: 'none' }}>{letter}</span>
            </div>
            <span className="alphabet-card-label">{letter}</span>
        </motion.div>
    );
};

const AlphabetDetailView = ({ type }) => {
    const navigate = useNavigate();
    const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const title = type === 'ASL' ? 'ASL Alphabets' : 'ISL Alphabets';

    return (
        <div className="alphabet-detail-view">
            <header className="detail-header">
                <button className="back-btn" onClick={() => navigate('/learn')}>
                    <ChevronLeft size={24} />
                </button>
                <h3>{title}</h3>
                <div style={{ width: 40 }}></div> {/* Balance header */}
            </header>

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="detail-content"
                >
                    <div className="detail-intro">
                        <h2>{type} Masterclass</h2>
                        <p>Learn the {type} finger-spelling for each letter</p>
                    </div>

                    <div className="alphabet-grid">
                        {alphabets.map(letter => (
                            <AlphabetCard key={letter} letter={letter} type={type} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AlphabetDetailView;
