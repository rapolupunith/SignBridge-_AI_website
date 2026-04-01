import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, ArrowLeft, MessageSquare, BookOpen, Send, Mail, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { submitFeedback, getSession } from './api';

const SupportView = () => {
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleSend = async (e) => {
        e.preventDefault();
        if (!message.trim()) return;
        setIsLoading(true);
        setErrorMsg('');

        const session = getSession();
        const payload = {
            message: message.trim(),
            category: subject.trim() || 'Support',
            user_id: session?.user_id ?? null,
            user_name: session?.full_name ?? null,
            email: session?.email ?? null,
            rating: 5,
        };

        const { error } = await submitFeedback(payload);

        if (error) {
            setErrorMsg(error);
            setIsLoading(false);
            return;
        }

        setIsLoading(false);
        setSuccess(true);
        setSubject('');
        setMessage('');
        setTimeout(() => setSuccess(false), 4000);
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
                                <div className="card-icon" style={{ backgroundColor: '#F5F3FF', color: '#8B5CF6', width: '40px', height: '40px', margin: 0, borderRadius: '10px' }}>
                                    <HelpCircle size={20} />
                                </div>
                                <h1 style={{ margin: 0 }}>Help &amp; Support</h1>
                            </div>
                            <p>We're here to help you bridge the gap in communication.</p>
                        </div>
                        <Link to="/profile" className="settings-back-btn">
                            <ArrowLeft size={18} /> Back to Profile
                        </Link>
                    </div>

                    <div className="settings-grid" style={{ gridTemplateColumns: '1.2fr 1fr' }}>
                        <div>
                            <h3 style={{ fontSize: '24px', marginBottom: '24px' }}>Quick Documentation</h3>
                            <div className="history-list">
                                <Link to="#" className="history-card" style={{ textDecoration: 'none' }}>
                                    <div className="history-thumb" style={{ backgroundColor: '#EEF2FF' }}><BookOpen color="#6366F1" /></div>
                                    <div className="history-info">
                                        <h4>User Guide</h4>
                                        <p>Learn how to use AI scanning and practice modes.</p>
                                    </div>
                                    <Send size={16} color="#CBD5E1" style={{ marginLeft: 'auto' }} />
                                </Link>
                                <Link to="#" className="history-card" style={{ textDecoration: 'none' }}>
                                    <div className="history-thumb" style={{ backgroundColor: '#F0F9FF' }}><ShieldCheck color="#0EA5E9" /></div>
                                    <div className="history-info">
                                        <h4>Privacy Policy</h4>
                                        <p>How we handle your camera and personal data.</p>
                                    </div>
                                    <Send size={16} color="#CBD5E1" style={{ marginLeft: 'auto' }} />
                                </Link>
                            </div>
                        </div>

                        <div className="card" style={{ background: '#F8FAFC', padding: '32px', border: 'none' }}>
                            <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Contact Expert</h3>

                            <form onSubmit={handleSend}>
                                <div className="detail-item" style={{ marginBottom: '16px' }}>
                                    <label>Subject</label>
                                    <input
                                        type="text"
                                        placeholder="Technical Issue"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                    />
                                </div>
                                <div className="detail-item" style={{ marginBottom: '20px' }}>
                                    <label>How can we help?</label>
                                    <textarea
                                        style={{ width: '100%', padding: '14px 18px', borderRadius: '12px', border: '1.5px solid #E2E8F0', height: '120px', fontFamily: 'inherit', resize: 'vertical' }}
                                        placeholder="Describe your issue here..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        required
                                    />
                                </div>

                                {errorMsg && (
                                    <div className="api-error-msg" style={{ marginBottom: '12px' }}>{errorMsg}</div>
                                )}

                                {success && (
                                    <div className="api-success-msg" style={{ marginBottom: '12px' }}>
                                        <CheckCircle2 size={16} style={{ marginRight: '6px' }} />
                                        Message sent successfully!
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    style={{ width: '100%' }}
                                    disabled={isLoading}
                                >
                                    {isLoading ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>

                            <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: '#94A3B8' }}>
                                <Mail size={12} style={{ display: 'inline', marginRight: '4px' }} /> support@signbridge.ai
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default SupportView;
