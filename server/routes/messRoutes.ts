import { Router } from 'express';
import { getAllMesses, getMessById } from '../controllers/messController';

const router = Router();

router.get('/', getAllMesses);
router.get('/:id', getMessById);

export default router;
