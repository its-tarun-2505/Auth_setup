import React, { useContext } from 'react'

import { Routes, Route, Navigate } from 'react-router-dom'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'
import ProtectedRoute from './ProtectedRoute'
import AuthLayout from '../WrapperComponent/AuthLayout'
import { AuthContext } from '../context/AuthContext'

const AppRoutes = () => {
    const { loggedInStatus, loading } = useContext(AuthContext);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <Routes>
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={loggedInStatus ? <Navigate to="/dashboard" /> : <Login />} />
                    <Route path="/register" element={loggedInStatus ? <Navigate to="/dashboard" /> : <Register />} />
                </Route>

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Redirect root to login or dashboard based on auth status */}
                <Route path="/" element={loggedInStatus ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />

                {/* Catch all undefined routes */}
                <Route path="*" element={<Navigate to={loggedInStatus ? "/dashboard" : "/login"} />} />
            </Routes>
        </div>
    )
}

export default AppRoutes