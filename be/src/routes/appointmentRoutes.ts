import { Router } from 'express';
import { AppointmentController } from '../controllers/AppointmentController';

const router = Router();

router.get('/', AppointmentController.getAll);
router.get('/user/:userId', AppointmentController.getByUser);
router.get('/user/:userId/new-results', AppointmentController.getNewExamResults);
router.get('/doctor/:doctorId', AppointmentController.getByDoctor);  // lịch hẹn theo bác sĩ
router.get('/:id', AppointmentController.getById);
router.post('/', AppointmentController.create);
router.patch('/:id/status', AppointmentController.updateStatus);
router.patch('/:id/complete', AppointmentController.completeExam);               // hoàn thành + nhập kết quả khám
router.post('/:id/mark-result-notified', AppointmentController.markExamNotified); // đánh dấu đã xem kết quả khám
router.delete('/:id', AppointmentController.delete);


export default router;
