"use client"

import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
    user: any | null;
    login: (credentials: any) => Promise<void>;
    signup: (userData: any) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<any | null>(null);

    useEffect(() => {
        const savedUser = localStorage.getItem('Glaxier Money_money_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = async (credentials: any) => {
        // Mock login logic
        const mockUser = { id: '1', email: credentials.email, name: 'John Doe' };
        setUser(mockUser);
        localStorage.setItem('Glaxier Money_money_user', JSON.stringify(mockUser));
    };

    const signup = async (userData: any) => {
        // Mock signup logic
        const mockUser = { id: '1', email: userData.email, name: userData.name };
        setUser(mockUser);
        localStorage.setItem('Glaxier Money_money_user', JSON.stringify(mockUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('Glaxier Money_money_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
