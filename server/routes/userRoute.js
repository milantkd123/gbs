import express from 'express';
// Pehle adminLogin ko import karein (Check karein ye kis controller mein hai)
import { signup, login, forgotPassword, resetPassword, allUsers, adminLogin } from '../controllers/authController.js'; 

const userRouter = express.Router();

// --- ADMIN ROUTE (Yeh missing tha) ---
userRouter.post('/admin', adminLogin); 

// Baaki routes
userRouter.post('/register', signup); 
userRouter.post('/login', login);
userRouter.get('/all-users', allUsers);
userRouter.post('/forgot-password', forgotPassword);
userRouter.post('/reset-password', resetPassword);

export default userRouter;