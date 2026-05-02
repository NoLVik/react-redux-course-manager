import { Router } from 'express';
import { UserController } from '../controllers/user.controller.js';

const router = Router();
router.get('/', UserController.getUsers);
router.post('/', UserController.createUser);
router.delete('/:id', UserController.deleteUser);
router.put('/:id', UserController.updateUser);

export default router;