import express from 'express';
import { addInquiry, listMessages } from '../controllers/ContactController.js';
import adminAuth from '../middlewares/adminAuth.js'

const contactRouter = express.Router();

contactRouter.post('/add', addInquiry);
contactRouter.get('/list',adminAuth, listMessages);

export default contactRouter;