import { Router } from 'express';
import { register, login, getMe, logout } from '../controllers/authController';
import { authMiddleware, requireAuth } from '../middleware/auth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authMiddleware, requireAuth, getMe);
router.post('/logout', logout);

export default router;
