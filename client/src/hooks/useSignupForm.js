import { useState } from "react";
import { validateRegisterForm } from "../utils/validateForm";
import api from '../api/axiosInstance';
import { useNavigate } from "react-router-dom";

const useRegisterForm = () => {
    const navigate = useNavigate();
    
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // reset error and start loading
        setError(null);
        setLoading(true);

        // validate form data
        const error = validateRegisterForm(form);
        if(error){
            setLoading(false);
            setError(error);
            return;
        }

        try{
            const response = await api.post('/api/user/register', form); 
            const {success, message} = response.data;

            if(success){
                alert(message);
                navigate('/login');
            }else{
                setError('Something went wrong!');
            }
        }
        catch(error){
            setError(error.message);
        }
        finally{
            setLoading(false);
        }
    };

    return {
        form,
        loading,
        error,
        setForm,
        handleSubmit
    };
};

export default useRegisterForm;
