import { Router } from 'express';
import { getMyMess, updateMyMess, createOwnerMess } from '../controllers/ownerController';
import { authMiddleware, requireAuth, requireRole } from '../middleware/auth';

const router = Router();

router.use(authMiddleware, requireAuth, requireRole('owner', 'admin'));

router.get('/my-mess', getMyMess);
router.put('/mess/:id', updateMyMess);
router.post('/mess', createOwnerMess);

export default router;
