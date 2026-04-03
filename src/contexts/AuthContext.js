import { createContext, useState, useEffect, useContext } from 'react';

import * as authService from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('accessToken');
        if (!token) return setUser(null);

        const fetchUser = async () => {
            try {
                const res = await authService.authMe();
                // console.log('auth me', res);
                setUser(res.user);
            } catch (err) {
                setUser(null);
            }
        };
        fetchUser();
    }, []);

    const logout = () => {
        setUser(null);
        document.cookie = 'access_token=; Max-Age=0';
    };

    return <AuthContext.Provider value={{ user, setUser, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
