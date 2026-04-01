import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MessageSquare, Home, Heart } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const LearningCard = ({ icon: Icon, title, subtitle, iconColor, iconBg, path }) => (
    <Link to={path} style={{ textDecoration: 'none', color: 'inherit' }}>
        <motion.div
            className="learning-card"
            whileHover={{ y: -4, boxShadow: '0 12px 20px rgba(0,0,0,0.08)' }}
            whileTap={{ scale: 0.98 }}
        >
            <div className="learning-card-icon-container">
                <div className="learning-card-icon-bg" style={{ backgroundColor: iconBg }}>
                    <Icon size={24} style={{ color: iconColor }} />
                </div>
            </div>

            <div className="learning-card-info">
                <h4>{title}</h4>
                <p>{subtitle}</p>
            </div>

            <ChevronRight size={18} className="learning-card-chevron" />
        </motion.div>
    </Link>
);

const DailyWordsView = () => {
    const navigate = useNavigate();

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
                    <h1 className="page-title">Vocabulary Hub</h1>
                    <p className="page-subtitle">Expand your sign language vocabulary with common daily words</p>

                    <div className="learning-cards-list">
                        <LearningCard
                            icon={MessageSquare}
                            iconColor="#6366F1"
                            iconBg="#EEF2FF"
                            title="Basic conversation words"
                            subtitle="Greetings, yes/no, and simple phrases"
                            path="/learn/basic-conversation"
                        />

                        <LearningCard
                            icon={Home}
                            iconColor="#10B981"
                            iconBg="#ECFDF5"
                            title="Daily Use Words"
                            subtitle="Food, activities, and objects"
                            path="/learn/daily-use"
                        />

                        <LearningCard
                            icon={Heart}
                            iconColor="#EF4444"
                            iconBg="#FEE2E2"
                            title="Emergency Signs"
                            subtitle="Critical signs for safety"
                            path="/learn/emergency"
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default DailyWordsView;
