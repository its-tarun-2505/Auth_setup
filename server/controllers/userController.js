import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import Users from '../model/User.js';
import { sendResponse, sendErrorResponse } from '../utils/response.js';

export const handleRegister = async(req, res) => {
    try{
        let {name, email, password} = req.body;
        email = email.toLowerCase();
        
        // make entry in db
        const user = await Users.create({name, email, password});

        const data = {
            data: {name, email},
            message: `Welcome, ${name}! Your registration is complete.`
        };

        return sendResponse(res, data, 201);
    }
    catch(error){
        return sendErrorResponse(res, error);
    }
} 


export const handleLogin = async(req, res) => {
    try{
        const { email, password } = req.body;  

        // find user in db
        const user = await Users.findOne({
            where: {email}
        });

        if(!user){
            const error = new Error("User not found");
            error.statusCode = 404;
            throw error;
        }
        
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        
        if(!isPasswordMatch){
            const error = new Error("Password provided is incorrect. Please re-enter your credentials.");
            error.statusCode = 404;
            throw error;
        }

        const token = jwt.sign(
            {
                userId: user.id,
                name: user.name,
                email: user.email
            }, 
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        );
    
        const data = {
            message: "Login successfully!",
            token: token
        };
        
        sendResponse(res, data, 200);
    }
    catch(error){
        return sendErrorResponse(res, error)
    }
}


export const handleVerifyToken = async(req, res) => {
    try {
        const { userId, email, name } = req.user;
        const user = await Users.findOne({
            where: { id: userId }
        });

        if (!user) {
            const error = new Error("User not found in database");
            error.statusCode = 401;
            throw error;
        }

        const data = {
            message: "Token is valid",
            user: {
                userId,
                email,
                name
            }
        };

        return sendResponse(res, data, 200);
    } catch (error) {
        return sendErrorResponse(res, error);
    }
}