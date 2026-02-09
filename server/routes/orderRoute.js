import express from 'express';
import authUser from '../middlewares/auth.js';
import adminAuth from '../middlewares/adminAuth.js'
import { placeOrder, verifyRazorpay, getUserOrders, allOrders, updateStatus,razorpayWebhook } from '../controllers/orderController.js';

const orderRouter = express.Router();

// User Routes
orderRouter.post('/place', authUser, placeOrder); // Isme Razorpay logic hai
orderRouter.post('/verifyRazorpay', authUser, verifyRazorpay); // Payment success hone par ye call hoga

orderRouter.post('/razorpay-webhook', razorpayWebhook);
orderRouter.post('/user-orders', authUser, getUserOrders);
// Admin Routes
orderRouter.get('/list', adminAuth, allOrders);
orderRouter.post('/status', adminAuth, updateStatus);

export default orderRouter;