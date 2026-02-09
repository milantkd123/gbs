import express from 'express';
import multer from 'multer';
import path from 'path';
import { addProduct,listProducts,removeProduct,updateProduct,singleProduct } from '../controllers/productController.js';
import adminAuth from '../middlewares/adminAuth.js'

const router = express.Router();

// 1. Configure how files are saved
const storage = multer.diskStorage({
    destination: 'uploads/', // Files go here
    filename: (req, file, callback) => {
        // Creates a name like: 1712345678-myimage.jpg
        callback(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

// This MUST ALSO be 'images'
router.post('/add',adminAuth, upload.array('images', 6), addProduct);
router.get('/list', listProducts);
router.post('/remove',adminAuth, removeProduct); // Using POST because we send the ID in body
// Ensure Multer is added to the update route just like the add route
router.post('/update',adminAuth, upload.array('images', 6), updateProduct);
router.post('/single', singleProduct);

export default router;