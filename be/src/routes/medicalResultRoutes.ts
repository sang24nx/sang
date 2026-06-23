import { Router } from 'express';
import { MedicalResultController } from '../controllers/MedicalResultController';

const router = Router();

router.get('/', MedicalResultController.getAll);
router.get('/lookup', MedicalResultController.lookup);
router.get('/new-ready', MedicalResultController.getNewReady);       // poll kết quả mới
router.post('/:id/mark-notified', MedicalResultController.markNotified); // đánh dấu đã đọc
router.get('/:id', MedicalResultController.getById);

export default router;
