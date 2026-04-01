import React, { useState, useEffect } from 'react';
import {
    User,
    Languages,
    Accessibility,
    History,
    HelpCircle,
    LogOut,
    Trash2,
    Pencil,
    ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from './UserContext';

const ProfileView = () => {
    const navigate = useNavigate();
    const { user, logout, loading } = useUser();

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
        }
    }, [user, loading, navigate]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        {
            id: 'personal',
            title: 'Personal Information',
            desc: 'View and update your personal user details and contact info.',
            path: '/profile/personal',
            icon: <User size={28} />,
            color: '#6366F1',
            bgColor: '#EEF2FF'
        },
        {
            id: 'language',
            title: 'Language Preferences',
            desc: 'Configure primary and secondary languages for AI translation.',
            path: '/profile/languages',
            icon: <Languages size={28} />,
            color: '#8B5CF6',
            bgColor: '#F5F3FF'
        },
        {
            id: 'accessibility',
            title: 'Accessibility Settings',
            desc: 'Customize the app experience for your specific accessibility needs.',
            path: '/profile/accessibility',
            icon: <Accessibility size={28} />,
            color: '#0EA5E9',
            bgColor: '#F0F9FF'
        },
        {
            id: 'history',
            title: 'Translation History',
            desc: 'Review your past sign detection sessions and accuracy reports.',
            path: '/profile/history',
            icon: <History size={28} />,
            color: '#6366F1',
            bgColor: '#EEF2FF'
        },
        {
            id: 'support',
            title: 'Help & Support',
            desc: 'Get technical assistance or browse through our user guides.',
            path: '/profile/support',
            icon: <HelpCircle size={28} />,
            color: '#8B5CF6',
            bgColor: '#F5F3FF'
        }
    ];

    if (!user) return null;

    return (
        <div className="web-profile-container">
            <div className="container">
                <header className="web-section-header" style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <span className="subtitle">Account Settings</span>
                    <h2 style={{ fontSize: '48px' }}>Your Profile Dashboard</h2>
                    <p>Manage your account, preferences, and translation history in one place.</p>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '48px', alignItems: 'start' }}>
                    {/* User Mini Profile */}
                    <aside className="web-profile-sidebar" style={{ position: 'sticky', top: '120px' }}>
                        <div className="web-profile-user-card" style={{ marginBottom: 0 }}>
                            <div className="web-avatar-wrapper">
                                <div className="web-avatar">
                                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.full_name}`} alt="Profile" />
                                </div>
                                <div className="web-edit-badge"><Pencil size={18} /></div>
                            </div>
                            <div className="web-user-info">
                                <h2>{user.full_name}</h2>
                                <p>{user.email}</p>
                                <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <button
                                        className="btn btn-secondary"
                                        style={{ width: '100%', fontSize: '14px', color: '#EF4444' }}
                                        onClick={handleLogout}
                                    >
                                        <LogOut size={16} style={{ marginRight: '8px' }} /> Log Out
                                    </button>
                                    <button className="btn btn-link" style={{ fontSize: '14px', color: '#94A3B8', border: 'none', background: 'none', cursor: 'pointer' }}>
                                        <Trash2 size={14} style={{ marginRight: '6px' }} /> Delete Account
                                    </button>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Menu Grid */}
                    <div className="settings-menu-grid" style={{ marginTop: 0 }}>
                        {menuItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link to={item.path} className="settings-menu-card">
                                    <div className="icon-wrap" style={{ backgroundColor: item.bgColor, color: item.color }}>
                                        {item.icon}
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                    <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', color: item.color, fontWeight: '700', fontSize: '14px' }}>
                                        Open Settings <ChevronRight size={16} style={{ marginLeft: '4px' }} />
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileView;
