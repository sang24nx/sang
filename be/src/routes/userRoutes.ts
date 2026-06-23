import { Router } from 'express';
import { UserController } from '../controllers/UserController';

const router = Router();

router.get('/', UserController.getAll);
router.get('/:id', UserController.getById);
router.post('/register', UserController.register);
router.post('/login', UserController.login);
router.put('/:id', UserController.update);
router.delete('/:id', UserController.delete);

export default router;
