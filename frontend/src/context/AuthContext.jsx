import React, { createContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // Ambil data dari localStorage saat inisialisasi
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('feellogyUserToken');
        const username = localStorage.getItem('feellogyUsername');
        if (token && username) {
            setUser({ username, token });
        }
    }, []);

    const login = (userData) => {
        localStorage.setItem('feellogyUserToken', userData.token);
        localStorage.setItem('feellogyUsername', userData.username);
        setUser({ username: userData.username, token: userData.token });
    };

    const logout = () => {
        localStorage.removeItem('feellogyUserToken');
        localStorage.removeItem('feellogyUsername');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;