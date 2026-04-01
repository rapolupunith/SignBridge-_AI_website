import React from 'react';
import { motion } from 'framer-motion';
import { Accessibility, ArrowLeft, Volume2, Ear, ShieldCheck, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const AccessibilitySettingsView = () => {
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
                                <div className="card-icon" style={{ backgroundColor: '#F0F9FF', color: '#0EA5E9', width: '40px', height: '40px', margin: 0, borderRadius: '10px' }}>
                                    <Accessibility size={20} />
                                </div>
                                <h1 style={{ margin: 0 }}>Accessibility Settings</h1>
                            </div>
                            <p>Tailor the scanning and learning experience to your physical needs.</p>
                        </div>
                        <Link to="/profile" className="settings-back-btn">
                            <ArrowLeft size={18} /> Back to Profile
                        </Link>
                    </div>

                    <div className="history-list">
                        <div className="history-card" style={{ background: '#F8FAFC', padding: '24px' }}>
                            <div className="history-thumb" style={{ backgroundColor: '#EEF2FF' }}><Volume2 color="#6366F1" /></div>
                            <div className="history-info">
                                <h4 style={{ fontSize: '18px' }}>Real-time Vocalization</h4>
                                <p>Enable AI-powered text-to-speech for all detected signs automatically.</p>
                            </div>
                            <div className="history-meta">
                                <label className="switch">
                                    <input type="checkbox" defaultChecked />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </div>

                        <div className="history-card" style={{ background: '#F8FAFC', padding: '24px' }}>
                            <div className="history-thumb" style={{ backgroundColor: '#F0FDF4' }}><Ear color="#22C55E" /></div>
                            <div className="history-info">
                                <h4 style={{ fontSize: '18px' }}>Flash Alerts</h4>
                                <p>Use visual screen flashes or edge glows when a sign is detected.</p>
                            </div>
                            <div className="history-meta">
                                <label className="switch">
                                    <input type="checkbox" defaultChecked />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </div>

                        <div className="history-card" style={{ background: '#F8FAFC', padding: '24px' }}>
                            <div className="history-thumb" style={{ backgroundColor: '#FEF2F2' }}><Eye color="#EF4444" /></div>
                            <div className="history-info">
                                <h4 style={{ fontSize: '18px' }}>High Contrast UI</h4>
                                <p>Standardizes colors for better visibility in different lighting conditions.</p>
                            </div>
                            <div className="history-meta">
                                <label className="switch">
                                    <input type="checkbox" />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="settings-footer-actions">
                        <button className="btn btn-primary">Save Accessibility Profile</button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AccessibilitySettingsView;
