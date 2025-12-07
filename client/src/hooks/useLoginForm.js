import { validateLoginForm } from '../utils/validateForm';
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { AuthContext } from '../context/AuthContext';

const useLoginForm = () => {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);
    
    const [form, setForm] = useState({
        email: "",
        password: ""
    })

    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // reset error and start loading
        setError(null);
        setLoading(true);

        // validate form
        const error = validateLoginForm(form);
        if (error) {
            setLoading(false);
            setError(error);
            return;
        }

        try {
            const response = await api.post('/api/user/login', form);
            const { success, message, token } = response.data;

            if (success && token) {
                // Update auth context with user data and token
                login({
                    name: form.email.split('@')[0], // Extract name from email or get from response
                    email: form.email
                }, token);
                
                alert(message);
                navigate('/dashboard');
            } else {
                setError('Something went wrong');
            }
        }
        catch (error) {
            setError(error?.response?.data?.message || 'Login failed');
        }
        finally {
            setLoading(false);
        }
    }

    return {
        form, setForm, loading, error, handleSubmit
    };
}

export default useLoginForm;