export const validateRegisterForm = (form) => {

    if (!form.name || form.name.trim().length < 2) {
        return "Enter valid name" ;
    }

    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        return "Enter valid email" ;
    }

    if (!form.password || form.password.length < 6) {
        return "Password must be at least 6 characters long" ;
    }

    return null;
};

export const validateLoginForm = (form) => {
    
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        return "Enter valid email" ;
    }

    if (!form.password || form.password.length < 6) {
        return "Password must be at least 6 characters long" ;
    }

    return null;
};
