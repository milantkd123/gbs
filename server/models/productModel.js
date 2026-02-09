import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  // Common Fields
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true }, // label, ribbon, printer, printer_part
  bestseller: { type: Boolean }, // form-data sends this as string
  hsn: { type: String }, // form-data sends this as string

  // Image Array (Stores 1 to 6 Base64 strings)
  images: { type: [String], required: true },

  // Category Specific Fields (Dynamic)
  paper: String, 
  coreSize: String,
  rollUps: String,
  labelColor: String,
  ribbonColor: String,
  printerType: String,
  rollWinding: String,
  labelShape: String,
  labelCorner: String,
  labelUsage: String,
  size: String,
  ribbonGrade: String,
  brand: String,
  resolution: String,
  maxPrintSpeed: String,
  maxWidth: String,
  maxLength: String,
  physicalDimension: String,
  weight: String,
  labelRollCapacity: String,
  ribbonSupported: String,
  processor: String,
  memory: String,
  interfaces: String,
  power: String, operationSwitch: String,
  sensors: String,
  accessories: String,
  warranty: String,
  modelNumber: String
}, { timestamps: true, strict: false }); // strict: false allows flexible fields

const Product = mongoose.model('product', productSchema);
export default Product;
