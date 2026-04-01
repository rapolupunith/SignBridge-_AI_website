import React from 'react';
import { motion } from 'framer-motion';
import { Languages, ArrowLeft, Globe, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const LanguageSettingsView = () => {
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
                                <div className="card-icon" style={{ backgroundColor: '#F5F3FF', color: '#8B5CF6', width: '40px', height: '40px', margin: 0, borderRadius: '10px' }}>
                                    <Languages size={20} />
                                </div>
                                <h1 style={{ margin: 0 }}>Language Preferences</h1>
                            </div>
                            <p>Configure which languages the AI should prioritize for translation.</p>
                        </div>
                        <Link to="/profile" className="settings-back-btn">
                            <ArrowLeft size={18} /> Back to Profile
                        </Link>
                    </div>

                    <div className="settings-grid">
                        <div className="detail-item">
                            <label>Primary Language</label>
                            <select className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start', textAlign: 'left', border: '1.5px solid #E2E8F0', padding: '14px 18px', borderRadius: '12px' }}>
                                <option>English (United States)</option>
                                <option>Telugu (తెలుగు)</option>
                                <option>Hindi (हिन्दी)</option>
                                <option>Spanish (Español)</option>
                            </select>
                        </div>
                        <div className="detail-item">
                            <label>Secondary Language (Translation)</label>
                            <select className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start', textAlign: 'left', border: '1.5px solid #E2E8F0', padding: '14px 18px', borderRadius: '12px' }}>
                                <option>Telugu (తెలుగు)</option>
                                <option>English (United States)</option>
                                <option>Hindi (हिन्दी)</option>
                            </select>
                        </div>
                        <div className="detail-item">
                            <label>Regional Dialect</label>
                            <input type="text" defaultValue="Telangana ISL" />
                        </div>
                        <div className="detail-item">
                            <label>Text-to-Speech Voice</label>
                            <select className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start', textAlign: 'left', border: '1.5px solid #E2E8F0', padding: '14px 18px', borderRadius: '12px' }}>
                                <option>Premium Neural (Male)</option>
                                <option>Premium Neural (Female)</option>
                                <option>Standard Voice (English)</option>
                            </select>
                        </div>
                    </div>

                    <div className="settings-footer-actions">
                        <button className="btn btn-primary">Update Languages</button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LanguageSettingsView;
