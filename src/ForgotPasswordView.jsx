import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ChevronLeft, ArrowRight, Clock, CheckCircle2, Info } from 'lucide-react';
import { forgotPassword } from './api';

const ForgotPasswordView = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isPassVisible, setIsPassVisible] = useState(false);
    const [isConfirmVisible, setIsConfirmVisible] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const handleSendCode = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        // Call backend – it always returns 200 (security: doesn't reveal if email exists)
        const { error } = await forgotPassword({ email });
        if (error) { setErrorMsg(error); return; }
        setStep(2);
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        setSuccessMessage('Verified Successfully');
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setStep(3);
        }, 1500);
    };

    const handleResetPassword = (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) return;
        setSuccessMessage('Password Reset Successfully');
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            navigate('/login');
        }, 2000);
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <div className="auth-header text-left">
                            <div className="auth-icon-bg">
                                <Clock size={30} color="#6366F1" />
                            </div>
                            <h2>Forgot Password</h2>
                            <p>Enter the email address associated with your account and we'll send you a code to reset your password.</p>
                        </div>

                        <form className="auth-form" onSubmit={handleSendCode}>
                            <div className="form-group">
                                <label>Email Address</label>
                                <div className="input-container">
                                    <Mail size={20} className="input-icon" />
                                    <input
                                        type="email"
                                        placeholder="name@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {errorMsg && (
                                <div className="api-error-msg">{errorMsg}</div>
                            )}

                            <button type="submit" className="btn btn-primary auth-btn">
                                Send Code <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                            </button>
                        </form>

                        <div className="auth-footer">
                            <p>Remember your password? <button onClick={() => navigate('/login')} className="text-btn">Log In</button></p>
                        </div>
                    </motion.div>
                );
            case 2:
                return (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <div className="auth-header text-left">
                            <h2>Enter Verification Code</h2>
                            <p>We've sent a code to your email. Please enter it below to verify your identity.</p>
                        </div>

                        <form className="auth-form" onSubmit={handleVerifyOtp}>
                            <div className="form-group">
                                <div className="input-container">
                                    <input
                                        type="text"
                                        placeholder="Enter Code"
                                        className="text-center"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary auth-btn">
                                Verify
                            </button>
                        </form>
                    </motion.div>
                );
            case 3:
                return (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <div className="auth-header text-left">
                            <h2>New Password</h2>
                            <p>Create a strong new password for your account.</p>
                        </div>

                        <form className="auth-form" onSubmit={handleResetPassword}>
                            <div className="form-group">
                                <label>New Password</label>
                                <div className="input-container">
                                    <Lock size={20} className="input-icon" />
                                    <input
                                        type={isPassVisible ? "text" : "password"}
                                        placeholder="Enter new password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="visibility-toggle"
                                        onClick={() => setIsPassVisible(!isPassVisible)}
                                    >
                                        {isPassVisible ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Confirm Password</label>
                                <div className="input-container">
                                    <Lock size={20} className="input-icon" />
                                    <input
                                        type={isConfirmVisible ? "text" : "password"}
                                        placeholder="Confirm new password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="visibility-toggle"
                                        onClick={() => setIsConfirmVisible(!isConfirmVisible)}
                                    >
                                        {isConfirmVisible ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <div className="info-box">
                                <Info size={20} color="#6366F1" />
                                <div>
                                    <h5>Password Requirements:</h5>
                                    <p>Must be at least 8 characters long and include a mix of letters, numbers, and symbols.</p>
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary auth-btn">
                                Reset Password <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                            </button>
                        </form>
                    </motion.div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="auth-page">
            <div className="container narrow-container">
                <motion.div
                    className="auth-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <header className="auth-nav-header">
                        <button className="back-btn-small" onClick={() => step > 1 ? setStep(step - 1) : navigate('/login')}>
                            <ChevronLeft size={20} />
                        </button>
                        <div style={{ width: 20 }}></div>
                    </header>

                    <AnimatePresence mode="wait">
                        {renderStep()}
                    </AnimatePresence>
                </motion.div>
            </div>

            {showSuccess && (
                <div className="success-overlay">
                    <motion.div
                        className="success-modal"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                    >
                        <CheckCircle2 size={64} color="#10B981" />
                        <h3>{successMessage}</h3>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default ForgotPasswordView;
