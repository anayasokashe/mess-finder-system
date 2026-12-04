import { Router } from 'express';
import {
  getStats,
  createMessAdmin,
  updateMessAdmin,
  deleteMessAdmin,
  setDistanceAdmin,
  getUsersAdmin,
  deleteUserAdmin,
  resetDataAdmin,
} from '../controllers/adminController';
import { authMiddleware, requireAuth, requireRole } from '../middleware/auth';

const router = Router();

router.use(authMiddleware, requireAuth, requireRole('admin'));

router.get('/stats', getStats);
router.post('/messes', createMessAdmin);
router.put('/messes/:id', updateMessAdmin);
router.delete('/messes/:id', deleteMessAdmin);
router.put('/messes/:id/distance', setDistanceAdmin);
router.get('/users', getUsersAdmin);
router.delete('/users/:id', deleteUserAdmin);
router.post('/reset-data', resetDataAdmin);

export default router;
