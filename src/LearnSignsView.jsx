import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Hash, Asterisk } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const LearningCard = ({ icon, systemIcon: SystemIcon, title, subtitle, iconColor, iconBg, path }) => (
    <Link to={path} style={{ textDecoration: 'none', color: 'inherit' }}>
        <motion.div
            className="learning-card hover-reveal scale-up"
            whileHover={{ y: -6, boxShadow: '0 20px 30px rgba(0,0,0,0.12)' }}
            whileTap={{ scale: 0.96 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            <div className="learning-card-icon-container">
                <motion.div
                    className="learning-card-icon-bg"
                    style={{ backgroundColor: iconBg }}
                    whileHover={{ rotate: 10, scale: 1.1 }}
                >
                    {icon ? (
                        <span className="learning-card-text-icon" style={{ color: iconColor }}>{icon}</span>
                    ) : (
                        <SystemIcon size={24} style={{ color: iconColor }} />
                    )}
                </motion.div>
            </div>

            <div className="learning-card-info">
                <h4>{title}</h4>
                <p>{subtitle}</p>
            </div>

            <motion.div
                whileHover={{ x: 4 }}
                transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.6 }}
            >
                <ChevronRight size={18} className="learning-card-chevron" />
            </motion.div>
        </motion.div>
    </Link>
);

const LanguageButton = ({ title, isSelected, onClick }) => (
    <button
        className={`language-btn ${isSelected ? 'selected' : ''}`}
        onClick={onClick}
    >
        {title}
    </button>
);

const LearnSignsView = () => {
    const navigate = useNavigate();
    const [selectedLanguage, setSelectedLanguage] = useState('English');

    return (
        <div className="learn-signs-view">
            <header className="learn-header">
                <button className="back-btn" onClick={() => navigate('/')}>
                    <ChevronLeft size={24} />
                </button>
            </header>

            <div className="container narrow-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="page-title">Learn Signs</h1>
                    <p className="page-subtitle">Master sign language at your own pace</p>

                    <div className="learning-cards-list">
                        <LearningCard
                            icon="A"
                            iconColor="#6366F1"
                            iconBg="#EEF2FF"
                            title="ASL"
                            subtitle="American Sign Language"
                            path="/learn/asl"
                        />

                        <LearningCard
                            icon="I"
                            iconColor="#10B981"
                            iconBg="#ECFDF5"
                            title="ISL"
                            subtitle="Indian Sign Language"
                            path="/learn/isl"
                        />

                        <LearningCard
                            systemIcon={Hash}
                            iconColor="#8B5CF6"
                            iconBg="#F5F3FF"
                            title="Numbers"
                            subtitle="Count from 0 and beyond"
                            path="/learn/numbers"
                        />

                        <LearningCard
                            systemIcon={Asterisk}
                            iconColor="#6366F1"
                            iconBg="#EEF2FF"
                            title="Emergency Words"
                            subtitle="Critical signs for safety"
                            path="/learn/emergency"
                        />
                    </div>

                    <div className="language-selector-section">
                        <span className="section-label">AVAILABLE IN</span>
                        <div className="language-btns">
                            <LanguageButton
                                title="English"
                                isSelected={selectedLanguage === 'English'}
                                onClick={() => setSelectedLanguage('English')}
                            />
                            <LanguageButton
                                title="Telugu (తెలుగు)"
                                isSelected={selectedLanguage === 'Telugu'}
                                onClick={() => setSelectedLanguage('Telugu')}
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LearnSignsView;
