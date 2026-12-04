import { Router } from 'express';
import { getFavourites, toggleFavourite } from '../controllers/favouriteController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/', authMiddleware, getFavourites);
router.post('/toggle', authMiddleware, toggleFavourite);

export default router;
