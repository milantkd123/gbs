import Product from '../models/productModel.js';
import fs from 'fs'; // Required to delete local files

export const addProduct = async (req, res) => {


    try {
        const { name, description, price, category, bestseller, ...otherDetails } = req.body;

        // 2. Validation
        if (!name || !description || !price || !category) {
            return res.status(400).json({ success: false, message: "Required text fields are missing." });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ success: false, message: "Please upload at least one image." });
        }

        // 3. Extract filenames from Multer
        const imagesList = req.files.map(file => file.filename);

        // 4. Construct Product Object
        // We manually handle price and bestseller to ensure correct types
        const productData = {
            name,
            description,
            price: Number(price),
            category,
            images: imagesList,
            bestseller: bestseller === 'true' || bestseller === true, // Convert string "true" to Boolean
            ...otherDetails
        };

        const newProduct = new Product(productData);

        // 5. Save to MongoDB Atlas
        await newProduct.save();

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            productId: newProduct._id
        });

    } catch (error) {
        // 6. Detailed error logging
        console.error("DETAILED SERVER ERROR:", error);

        // Handle Mongoose Duplicate Key Error
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: "A product with this name already exists." });
        }

        res.status(500).json({
            success: false,
            message: error.message || "Internal Server Error"
        });
    }
};
// FETCH ALL PRODUCTS
export const listProducts = async (req, res) => {
    try {
        // Find all products and sort by 'createdAt' (newest first)
        const products = await Product.find({}).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            count: products.length,
            products
        });
    } catch (error) {
        console.error("List Products Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch products"
        });
    }
};

export const removeProduct = async (req, res) => {
    try {
        const { id } = req.body;
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }

        // 1. Delete image files from the 'uploads' folder
        product.images.forEach((filename) => {
            const filePath = `uploads/${filename}`;
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        });

        // 2. Delete from MongoDB
        await Product.findByIdAndDelete(id);

        res.json({ success: true, message: "Product and images removed" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// UPDATE PRODUCT (TEXT ONLY)

export const updateProduct = async (req, res) => {
    try {
        // 1. Extract ID and other details
        const { id, name, description, price, category, bestseller, existingImages, ...otherDetails } = req.body;

        if (!id) {
            return res.status(400).json({ success: false, message: "Product ID is missing" });
        }

        // 2. Handle Image Merging Logic
        let updatedImages = [];

        // Add back the images that were already there (if any)
        if (existingImages) {
            // If only one image is left, it comes as a string. If multiple, it's an array.
            updatedImages = Array.isArray(existingImages) ? [...existingImages] : [existingImages];
        }

        // Add the new images uploaded via Multer
        if (req.files && req.files.length > 0) {
            const newImageFilenames = req.files.map(file => file.filename);
            updatedImages = [...updatedImages, ...newImageFilenames];
        }

        // 3. Prepare the Update Object
        const updateData = {
            name,
            description,
            price: Number(price),
            category,
            bestseller: bestseller === 'true' || bestseller === true,
            images: updatedImages, // The merged array
            ...otherDetails
        };

        // 4. Update in MongoDB
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }

        res.json({
            success: true,
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {
        // 5. Log the actual error to your terminal so you can see it!
        console.error("UPDATE ERROR:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
export const singleProduct = async (req, res) => {
    try {
        const { productId } = req.body; // or req.params.id depending on your route
        const product = await Product.findById(productId);

        if (product) {
            res.json({ success: true, product });
        } else {
            res.json({ success: false, message: "Product not found" });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};