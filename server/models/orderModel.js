import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    userId: { type: String }, // Optional for Guest Checkout
    email: { type: String, required: true },
    phone: { type: String, required: true },
    items: { type: Array, required: true },
    amount: { type: Number, required: true },
    orderId: { type: String, unique: true, required: true }, // Format: GBS26-270001
    
    // Address Details (Nested Structure)
    address: {
        shipping: {
            firstName: { type: String, required: true },
            lastName: { type: String, required: true },
            companyName: { type: String },
            gstin: { type: String },
            streetAddress: { type: String, required: true },
            city: { type: String, required: true },
            state: { type: String, required: true },
            zipCode: { type: String, required: true }
        },
        billing: {
            firstName: { type: String },
            lastName: { type: String },
            streetAddress: { type: String },
            city: { type: String },
            state: { type: String },
            zipCode: { type: String }
        }
    },

    // Financials & Logistics
    taxDetails: { 
        cgst: { type: Number, default: 0 }, 
        sgst: { type: Number, default: 0 }, 
        igst: { type: Number, default: 0 }, 
        shippingFee: { type: mongoose.Schema.Types.Mixed } // Can be Number or String like "TO-PAY"
    },
    
    logisticsPartner: { type: String, default: 'Standard' },
    courierPartner: { type: String, default: "" }, // Added for tracking updates
    trackingId: { type: String, default: "" }, 
    
    status: { type: String, required: true, default: 'Pending' },
    paymentMethod: { type: String, required: true, default: 'Razorpay' },
    payment: { type: Boolean, required: true, default: false },
    date: { type: Number, required: true }

}, { timestamps: true }); // Automatically adds createdAt and updatedAt

const orderModel = mongoose.models.order || mongoose.model('order', orderSchema);

export default orderModel;