import jwt from 'jsonwebtoken'
import { sendErrorResponse } from '../utils/response.js';

const verifyToken = (req, res, next) => {
    try{

        const authHeader = req.headers.authorization;
        if(!authHeader){
            const error = new Error('Not Authorized');
            error.statusCode = 401;
            throw error;
        }

        const token = authHeader.split(" ")[1];

        jwt.verify(token, process.env.JWT_SECRET, (error, decoded) => {
            if(error){
                const error = new Error('Invalid or expired token');
                error.statusCode = 401;
                throw error;
            }

            req.user = decoded;
            console.log('User data from authHeader verfiy token file: ', req.user);
            next();
        })
    }
    catch(error){
        return sendErrorResponse(res, error);
    }
};

export default verifyToken;