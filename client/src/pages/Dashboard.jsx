import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const Dashboard = () => {
  const { logout, email, name } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, {email || name}!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Dashboard