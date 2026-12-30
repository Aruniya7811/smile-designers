import { createContext, useContext, useEffect, useState } from 'react';
import API from '../api';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
    const { showToast } = useToast();

    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem('userInfo');
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    // Vera tab la login / logout aana, indha tab um update aagum
    useEffect(() => {
        const onStorage = (e) => {
            if (e.key !== 'userInfo' && e.key !== null) return;
            try {
                const saved = localStorage.getItem('userInfo');
                setUser(saved ? JSON.parse(saved) : null);
            } catch {
                setUser(null);
            }
        };

        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    const saveUser = (data) => {
        localStorage.setItem('userInfo', JSON.stringify(data));
        setUser(data);
    };

    const login = async (email, password) => {
        const { data } = await API.post('/auth/login', { email, password });
        saveUser(data);
        showToast({
            type: 'success',
            title: 'Login successful',
            message: `Welcome back, ${data.name}!`,
        });
        return data;
    };

    const register = async (form) => {
        const { data } = await API.post('/auth/register', form);
        saveUser(data);
        showToast({
            type: 'success',
            title: 'Account created successfully',
            message: `Welcome to Smile Designer, ${data.name}!`,
        });
        return data;
    };

    const logout = () => {
        localStorage.removeItem('userInfo');
        setUser(null);
        showToast({
            type: 'success',
            title: 'Logged out successfully',
            message: 'Thank you for visiting Smile Designer. See you again!',
            actionLabel: 'Login now',
            actionTo: '/login',
            duration: 10000,
        });
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}