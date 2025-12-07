import React, { useContext, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { loggedInStatus, loading, token, verifyTokenWithServer } = useContext(AuthContext);
    const [tokenValid, setTokenValid] = useState(false);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const validateAccessToken = async () => {
            if (!token) {
                setTokenValid(false);
                setChecking(false);
                return;
            }

            // Re-verify token when accessing protected route
            await verifyTokenWithServer(token);
            setTokenValid(true);
            setChecking(false);
        };

        validateAccessToken();
    }, [token, verifyTokenWithServer]);

    if (loading || checking) {
        return <div>Loading...</div>;
    }

    if (!loggedInStatus || !token || !tokenValid) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;