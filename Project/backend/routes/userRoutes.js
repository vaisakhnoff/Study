import express from 'express'
import { getProfile, updateProfile } from "../controller/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { login, register } from '../controller/authControllers.js';
import { upload } from '../middleware/uploadMiddleware.js'

const router = express.Router();



router.post('/register',register);
router.post('/login',login);

router.get('/me',authMiddleware,getProfile);

router.put('/profile',
  authMiddleware,
  upload.single('profileImage'),
  updateProfile
)

export default router
