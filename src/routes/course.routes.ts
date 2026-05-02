import { Router } from 'express';
import { CourseController } from '../controllers/course.controller.js';

const router = Router();

router.get('/', CourseController.getCourses);
router.post('/', CourseController.createCourse);
router.put('/:id', CourseController.updateCourse);
router.delete('/:id', CourseController.deleteCourse);

export default router;