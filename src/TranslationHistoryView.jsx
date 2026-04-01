import React from 'react';
import { motion } from 'framer-motion';
import { History, ArrowLeft, Globe, Filter, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const TranslationHistoryView = () => {
    const [historyData, setHistoryData] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const storedHistory = JSON.parse(localStorage.getItem('translation_history') || '[]');
        setHistoryData(storedHistory);
        setLoading(false);
    }, []);

    const clearHistory = () => {
        if (window.confirm("Are you sure you want to clear your translation history?")) {
            localStorage.removeItem('translation_history');
            setHistoryData([]);
        }
    };

    return (
        <div className="settings-page-container">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="settings-card"
                >
                    <div className="settings-header">
                        <div className="settings-title-group">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                <div className="card-icon" style={{ backgroundColor: '#EEF2FF', color: '#6366F1', width: '40px', height: '40px', margin: 0, borderRadius: '10px' }}>
                                    <History size={20} />
                                </div>
                                <h1 style={{ margin: 0 }}>Translation History</h1>
                            </div>
                            <p>Browse through your past detections and improve your AI accuracy.</p>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                            {historyData.length > 0 && (
                                <button className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '14px', color: '#EF4444' }} onClick={clearHistory}>
                                    <Download size={16} style={{ marginRight: '8px' }} /> Clear History
                                </button>
                            )}
                            <Link to="/profile" className="settings-back-btn" style={{ textDecoration: 'none' }}>
                                <ArrowLeft size={18} /> Back to Profile
                            </Link>
                        </div>
                    </div>

                    <div className="history-list">
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '40px' }}>Loading history...</div>
                        ) : historyData.length > 0 ? (
                            historyData.map((item) => (
                                <motion.div 
                                    key={item.id} 
                                    className="history-card"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                >
                                    <Link to={`/demo?v=${item.videoName}`} style={{ display: 'flex', width: '100%', textDecoration: 'none', color: 'inherit', alignItems: 'center' }}>
                                        <div className="history-thumb">
                                            <Globe size={28} />
                                        </div>
                                        <div className="history-info">
                                            <h4>{item.word}</h4>
                                            <div style={{ display: 'flex', gap: '16px', marginTop: '4px' }}>
                                                <p style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                    <Filter size={12} /> {item.type}
                                                </p>
                                                <p>{item.date} • {item.time}</p>
                                            </div>
                                        </div>
                                        <div className="history-meta">
                                            <span className="history-score">{item.score}</span>
                                            <span className="history-date">Confidence</span>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))
                        ) : (
                            <div className="no-history-state" style={{ textAlign: 'center', padding: '100px 20px' }}>
                                <div style={{ 
                                    width: '80px', 
                                    height: '80px', 
                                    margin: '0 auto 24px', 
                                    backgroundColor: '#F1F5F9', 
                                    borderRadius: '50%', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center',
                                    color: '#94A3B8'
                                }}>
                                    <History size={40} />
                                </div>
                                <h3 style={{ fontSize: '20px', color: '#1E293B', marginBottom: '8px' }}>No recent videos</h3>
                                <p style={{ color: '#64748B', maxWidth: '300px', margin: '0 auto' }}>Your translation history will appear here once you've used the AI Sign Scanner.</p>
                                <Link to="/demo" className="btn btn-primary" style={{ marginTop: '32px', display: 'inline-block', textDecoration: 'none' }}>
                                    Go to AI Scanner
                                </Link>
                            </div>
                        )}
                    </div>

                    {historyData.length > 5 && (
                        <div style={{ textAlign: 'center', marginTop: '40px' }}>
                            <button className="btn btn-secondary">Load More History</button>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default TranslationHistoryView;
