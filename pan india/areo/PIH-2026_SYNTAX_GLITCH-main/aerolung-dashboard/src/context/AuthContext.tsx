import React, { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, logout as apiLogout } from '../services/api';

interface AuthContextType {
    isAuthenticated: boolean;
    token: string | null;
    login: (email: string, pass: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [token, setToken] = useState<string | null>(localStorage.getItem('aerolung_token'));

    const isAuthenticated = !!token;

    useEffect(() => {
        if (token) {
            localStorage.setItem('aerolung_token', token);
        } else {
            localStorage.removeItem('aerolung_token');
        }
    }, [token]);

    const login = async (email: string, pass: string) => {
        const data = await apiLogin(email, pass);
        setToken(data.token);
    };

    const logout = async () => {
        try {
            await apiLogout();
        } catch (e) {
            console.error("Logout API failed", e);
        } finally {
            setToken(null);
        }
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
