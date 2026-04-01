import React, { createContext, useState, useContext, useEffect } from 'react';
import { getSession, saveSession, clearSession as apiClearSession } from './api';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const session = getSession();
        if (session) {
            setUser(session);
        }
        setLoading(false);
    }, []);

    const login = (userData) => {
        saveSession(userData);
        setUser(userData);
    };

    const logout = () => {
        apiClearSession();
        setUser(null);
    };

    const updateUser = (userData) => {
        saveSession(userData);
        setUser(userData);
    };

    return (
        <UserContext.Provider value={{ user, loading, login, logout, updateUser }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
