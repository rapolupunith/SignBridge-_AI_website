import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NumberCard = ({ number }) => {
    const imageName = `num_${number}.png`;
    return (
        <motion.div
            className="alphabet-card"
            whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}
        >
            <div className="alphabet-card-visual" style={{ backgroundColor: '#F5F3FF' }}>
                <img
                    src={`/assets/${imageName}`}
                    alt={`Sign for number ${number}`}
                    className="sign-image"
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                    }}
                />
                <span style={{ color: '#8B5CF6', display: 'none' }}>{number}</span>
            </div>
            <span className="alphabet-card-label">{number}</span>
        </motion.div>
    );
};

const NumbersDetailView = () => {
    const navigate = useNavigate();
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    return (
        <div className="alphabet-detail-view">
            <header className="detail-header">
                <button className="back-btn" onClick={() => navigate('/learn')}>
                    <ChevronLeft size={24} />
                </button>
                <h3>Numbers</h3>
                <div style={{ width: 40 }}></div> {/* Balance header */}
            </header>

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="detail-content"
                >
                    <div className="detail-intro">
                        <h2>Number Signs</h2>
                        <p>Learn the signs for numbers 1 to 10</p>
                    </div>

                    <div className="alphabet-grid">
                        {numbers.map(num => (
                            <NumberCard key={num} number={num} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default NumbersDetailView;
