import { Router } from 'express';
import { getReviewsByMess, createReview } from '../controllers/reviewController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/mess/:messId', getReviewsByMess);
router.post('/', authMiddleware, createReview);

export default router;
