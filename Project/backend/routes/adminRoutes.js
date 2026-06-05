import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import adminMiddleware from '../middleware/adminMiddleware.js';
import { deleteUser, editUser, getUser } from '../controller/adminController.js';


const router = express.Router();

router.get('/users',authMiddleware,adminMiddleware,getUser);

router.delete('/users/:id',authMiddleware,adminMiddleware,deleteUser);

router.put('/users/:id',authMiddleware,adminMiddleware,editUser)

export default router