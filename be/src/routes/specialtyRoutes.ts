import { Router } from 'express';
import { SpecialtyController } from '../controllers/SpecialtyController';

const router = Router();

router.get('/', SpecialtyController.getAll);
router.get('/:id', SpecialtyController.getById);

export default router;
