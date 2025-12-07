import express from 'express';
import { handleRegister, handleLogin, handleVerifyToken } from '../controllers/userController.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

router.post('/register', handleRegister);
router.post('/login', handleLogin);
router.get('/verify', verifyToken, handleVerifyToken);

export default router;