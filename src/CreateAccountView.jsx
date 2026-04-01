import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Hand, ChevronLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { signup } from './api';
import { useUser } from './UserContext';

const CreateAccountView = () => {
    const { login } = useUser();
    const navigate = useNavigate();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isConfirmVisible, setIsConfirmVisible] = useState(false);
    const [isTermsAccepted, setIsTermsAccepted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!fullName || !email || !password || password !== confirmPassword || !isTermsAccepted) {
            if (password !== confirmPassword) setErrorMsg("Passwords do not match.");
            return;
        }
        setIsLoading(true);
        setErrorMsg('');

        const { data, error } = await signup({ full_name: fullName, email, password });

        if (error) {
            setErrorMsg(error);
            setIsLoading(false);
            return;
        }

        setIsLoading(false);
        setShowSuccess(true);

        // Auto-login after successful signup if backend returns user id
        if (data && data.user_id) {
            login({ user_id: data.user_id, full_name: fullName, email: email });
        }

        setTimeout(() => {
            navigate('/');
        }, 2000);
    };

    return (
        <div className="auth-page">
            <div className="container narrow-container">
                <motion.div
                    className="auth-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <header className="auth-nav-header">
                        <button className="back-btn-small" onClick={() => navigate('/login')}>
                            <ChevronLeft size={20} />
                        </button>
                        <div className="mini-logo">
                            <div className="mini-logo-icon">
                                <Hand size={14} color="white" />
                            </div>
                            <span>SignBridge AI</span>
                        </div>
                        <div style={{ width: 32 }}></div>
                    </header>

                    <div className="auth-header text-left">
                        <h2>Create Account</h2>
                        <p>Join the bridge between English & Telugu sign language.</p>
                    </div>

                    <form className="auth-form" onSubmit={handleRegister}>
                        <div className="form-group">
                            <label>FULL NAME</label>
                            <div className="input-container">
                                <User size={20} className="input-icon" />
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>EMAIL ADDRESS</label>
                            <div className="input-container">
                                <Mail size={20} className="input-icon" />
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>PASSWORD</label>
                            <div className="input-container">
                                <Lock size={20} className="input-icon" />
                                <input
                                    type={isPasswordVisible ? "text" : "password"}
                                    placeholder="........"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    className="visibility-toggle"
                                    onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                                >
                                    {isPasswordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>CONFIRM PASSWORD</label>
                            <div className="input-container">
                                <Lock size={20} className="input-icon" />
                                <input
                                    type={isConfirmVisible ? "text" : "password"}
                                    placeholder="........"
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

                        <div className="terms-checkbox">
                            <label className="checkbox-container">
                                <input
                                    type="checkbox"
                                    checked={isTermsAccepted}
                                    onChange={() => setIsTermsAccepted(!isTermsAccepted)}
                                />
                                <span className="checkmark"></span>
                                <span className="checkbox-text">
                                    I agree to the <Link to="#">Terms of Service</Link> and <Link to="#">Privacy Policy</Link>.
                                </span>
                            </label>
                        </div>

                        {errorMsg && (
                            <div className="api-error-msg">{errorMsg}</div>
                        )}

                        <button
                            type="submit"
                            className={`btn btn-primary auth-btn ${!isTermsAccepted ? 'disabled' : ''}`}
                            disabled={isLoading || !isTermsAccepted}
                        >
                            {isLoading ? "Creating..." : (
                                <>
                                    Create Account <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                                </>
                            )}
                        </button>
                    </form>
                    <div className="auth-footer">
                        <p>Already have an account? <Link to="/login">Login</Link></p>
                    </div>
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
                        <h3>Account Created Successfully</h3>
                        <p>Redirecting to login...</p>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default CreateAccountView;
