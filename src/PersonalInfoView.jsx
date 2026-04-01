import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, ArrowLeft, ShieldCheck, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { getUser, updateUser } from './api';
import { useUser } from './UserContext';

const PersonalInfoView = () => {
    const navigate = useNavigate();
    const { user, updateUser: updateGlobalUser, loading: sessionLoading } = useUser();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        const fetchUserData = async () => {
            if (sessionLoading) return;
            if (!user) {
                navigate('/login');
                return;
            }
            setIsLoading(true);
            const { data, error } = await getUser(user.user_id);
            if (error) {
                setErrorMsg(error);
                setIsLoading(false);
                return;
            }
            setFullName(data.full_name);
            setEmail(data.email);
            setIsLoading(false);
        };
        fetchUserData();
    }, [user, sessionLoading, navigate]);

    const handleSaveChanges = async () => {
        if (!user) return;

        setIsSaving(true);
        setErrorMsg('');
        const { data, error } = await updateUser(user.user_id, { full_name: fullName, email });

        if (error) {
            setErrorMsg(error);
            setIsSaving(false);
            return;
        }

        // Update local session info and global context
        updateGlobalUser({ ...user, full_name: data.full_name, email: data.email });
        setIsSaving(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    if (isLoading) {
        return <div className="loading-container">Loading profile...</div>;
    }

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
                                    <User size={20} />
                                </div>
                                <h1 style={{ margin: 0 }}>Personal Information</h1>
                            </div>
                            <p>Manage your identity and contact details across SignBridge AI.</p>
                        </div>
                        <Link to="/profile" className="settings-back-btn">
                            <ArrowLeft size={18} /> Back to Profile
                        </Link>
                    </div>

                    <div className="settings-grid">
                        <div className="detail-item">
                            <label>Full Name</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                />
                                <User size={18} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                            </div>
                        </div>
                        <div className="detail-item">
                            <label>Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <Mail size={18} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                            </div>
                        </div>
                        <div className="detail-item">
                            <label>Account Status</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 18px', background: '#F0FDF4', borderRadius: '12px', color: '#16A34A', fontWeight: '700' }}>
                                <ShieldCheck size={18} /> Verified Professional
                            </div>
                        </div>
                    </div>

                    {errorMsg && <div className="api-error-msg" style={{ marginTop: '20px' }}>{errorMsg}</div>}
                    {showSuccess && (
                        <div className="api-success-msg" style={{ marginTop: '20px' }}>
                            <CheckCircle2 size={18} style={{ marginRight: '8px' }} /> Changes saved successfully!
                        </div>
                    )}

                    <div className="settings-footer-actions">
                        <button
                            className="btn btn-primary"
                            disabled={isSaving}
                            onClick={handleSaveChanges}
                        >
                            {isSaving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default PersonalInfoView;
