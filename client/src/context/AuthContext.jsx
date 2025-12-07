import { createContext, useState, useEffect } from 'react';
import api from '../api/axiosInstance';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [userId, setUserId] = useState(null);
    const [loggedInStatus, setLoggedInStatus] = useState(false);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedToken = localStorage.getItem('token');
        if (storedToken) {
            verifyTokenWithServer(storedToken);
        } else {
            setLoading(false);
        }
    }, []);

    const verifyTokenWithServer = async (authToken) => {
        try {
            api.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;

            const response = await api.get('/api/user/verify');

            if (response.data?.success && response.data?.user) {
                const { userId, email, name } = response.data.user;
                setUserId(userId);
                setEmail(email);
                setName(name);
                setToken(authToken);
                setLoggedInStatus(true);
            } else {
                clearAuth();
            }
        } catch (error) {
            console.log('Token verification failed:', error.message);
            clearAuth();
        } finally {
            setLoading(false);
        }
    };

    const clearAuth = () => {
        localStorage.removeItem('token');
        setName('');
        setEmail('');
        setUserId(null);
        setToken(null);
        setLoggedInStatus(false);
        delete api.defaults.headers.common['Authorization'];
    };

    const login = (user, authToken) => {
        setName(user.name);
        setEmail(user.email);
        setUserId(user.userId || user.id);
        setToken(authToken);
        setLoggedInStatus(true);
        localStorage.setItem('token', authToken);
        api.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
    };

    const logout = () => {
        clearAuth();
    };

    return (
        <AuthContext.Provider value={{ 
            name, 
            email, 
            userId,
            loggedInStatus, 
            login, 
            logout, 
            token, 
            loading,
            verifyTokenWithServer
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;