import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Asterisk, Shield, Stethoscope, Flame, Pill, Ambulance, AlertOctagon, Car, Activity, Cross } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const getIconForWord = (word) => {
    switch (word.toLowerCase()) {
        case "help": return <Asterisk size={32} />;
        case "emergency": return <AlertOctagon size={32} />;
        case "doctor": return <Stethoscope size={32} />;
        case "police": return <Shield size={32} />;
        case "pain": return <Activity size={32} />;
        case "hospital": return <Cross size={32} />;
        case "fire": return <Flame size={32} />;
        case "medicine": return <Pill size={32} />;
        case "accident": return <Car size={32} />;
        case "ambulance": return <Ambulance size={32} />;
        case "danger": return <AlertOctagon size={32} />;
        case "call": return <Activity size={32} />;
        default: return <Asterisk size={32} />;
    }
};

const EmergencyWordCard = ({ word }) => {
    const displayTitle = word.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const imageName = `word_${word.toLowerCase()}.png`;

    return (
        <motion.div
            className="alphabet-card"
            whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}
        >
            <div className="alphabet-card-visual" style={{ backgroundColor: '#FEE2E2' }}>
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
                    <div style={{ color: '#EF4444' }}>{getIconForWord(word)}</div>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#EF4444' }}>{displayTitle}</span>
                </div>
            </div>
            <span className="alphabet-card-label">{displayTitle}</span>
        </motion.div>
    );
};

const EmergencyWordsView = () => {
    const navigate = useNavigate();
    const words = [
        "help", "emergency", "call", "doctor", "police",
        "pain", "hospital", "fire", "medicine", "accident",
        "ambulance", "danger"
    ];

    return (
        <div className="alphabet-detail-view">
            <header className="detail-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3>Emergency Signs</h3>
                <div style={{ width: 40 }}></div>
            </header>

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="detail-content"
                >
                    <div className="detail-intro">
                        <h2>Critical Signs</h2>
                        <p>Learn essential signs for emergency situations</p>
                    </div>

                    <div className="alphabet-grid">
                        {words.map(word => (
                            <EmergencyWordCard key={word} word={word} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default EmergencyWordsView;
