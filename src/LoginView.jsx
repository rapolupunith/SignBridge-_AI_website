import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, ArrowRight } from 'lucide-react';
import { login as apiLogin } from './api';
import { useUser } from './UserContext';

const LoginView = () => {
    const navigate = useNavigate();
    const { login } = useUser();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!email || !password) return;
        setIsLoading(true);
        setErrorMsg('');

        const { data, error } = await apiLogin({ email, password });

        if (error) {
            setErrorMsg(error);
            setIsLoading(false);
            return;
        }

        // Persist user session and update global context
        login({ user_id: data.user_id, full_name: data.full_name, email: data.email });
        setIsLoading(false);
        navigate('/');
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
                    <div className="auth-header">
                        <div className="auth-logo">
                            <User size={40} color="#3B82F6" />
                        </div>
                        <h2>Welcome Back</h2>
                        <p>Real-time sign language translator</p>
                    </div>

                    <form className="auth-form" onSubmit={handleLogin}>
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

                        <div className="form-group">
                            <label>Password</label>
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

                        <div className="forgot-password-link">
                            <Link to="/forgot-password">Forgot Password?</Link>
                        </div>

                        {errorMsg && (
                            <div className="api-error-msg">{errorMsg}</div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary auth-btn"
                            disabled={isLoading}
                        >
                            {isLoading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>Don't have an account? <Link to="/create-account">Create Account</Link></p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginView;
