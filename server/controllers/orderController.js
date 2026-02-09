import orderModel from "../models/orderModel.js";
import User from '../models/User.js';
import nodemailer from 'nodemailer';
import Razorpay from 'razorpay';
import crypto from 'crypto';

// --- 1. RAZORPAY CONFIG ---
const razorpayInstance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// --- 2. NODEMAILER CONFIG ---
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    tls: { rejectUnauthorized: false }
});

// --- 3. HELPER: SEQUENTIAL ID GENERATOR ---
const generateSequentialId = async () => {
    const now = new Date();
    const currentMonth = now.getMonth(); // 0 = Jan, 3 = April
    const currentYear = now.getFullYear();

    let startYear, endYear;

    // --- FINANCIAL YEAR LOGIC (April to March) ---
    if (currentMonth < 3) { 
        // Agar Jan, Feb, ya March hai, toh pichle saal se FY shuru hua tha
        startYear = (currentYear - 1).toString().slice(-2);
        endYear = currentYear.toString().slice(-2);
    } else {
        // Agar April se December hai, toh isi saal se FY shuru hua hai
        startYear = currentYear.toString().slice(-2);
        endYear = (currentYear + 1).toString().slice(-2);
    }

    const prefix = `GBS${startYear}${endYear}`; // Example: GBS2526

    // Find the last order with this specific FY prefix
    const lastOrder = await orderModel.findOne({
        orderId: { $regex: `^${prefix}` }
    }).sort({ createdAt: -1 });

    let sequence = "1001"; // Sequence starts from 1001

    if (lastOrder && lastOrder.orderId) {
        // Prefix hata kar purana number nikalna (GBS25261001 -> 1001)
        const lastSequenceStr = lastOrder.orderId.replace(prefix, "");
        const lastSequenceNum = parseInt(lastSequenceStr);
        
        if (!isNaN(lastSequenceNum)) {
            sequence = (lastSequenceNum + 1).toString();
        }
    }

    return `${prefix}${sequence}`; // Result: GBS25261001
};

// --- 4. CONTROLLER: PLACE ORDER (COD & RAZORPAY) ---
export const placeOrder = async (req, res) => {
    try {
        // frontend se 'formData' aa raha hai, 'address' nahi
        const { userId, items, amount, formData, taxDetails, logisticsPartner, paymentMethod } = req.body;

        const customId = await generateSequentialId();

        // Agar formData nahi aaya toh error handle karein
        if (!formData) {
            return res.json({ success: false, message: "Shipping details are missing" });
        }

        const orderData = {
            orderId: customId,
            userId,
            email: formData.email || req.body.email, 
            phone: formData.phone || req.body.phone,
            items,
            amount,
            // YAHAN FIX HAI: formData ko shipping address mein map karein
            address: {
                shipping: {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    companyName: formData.companyName,
                    gstin: formData.gstin,
                    streetAddress: formData.streetAddress,
                    city: formData.city,
                    state: formData.state,
                    zipCode: formData.zipCode
                },
                billing: {
                    firstName: formData.b_firstName || formData.firstName,
                    lastName: formData.b_lastName || formData.lastName,
                    streetAddress: formData.b_streetAddress || formData.streetAddress,
                    city: formData.b_city || formData.city,
                    state: formData.b_state || formData.state,
                    zipCode: formData.b_zipCode || formData.zipCode
                }
            },
            taxDetails,
            paymentMethod,
            payment: false,
            logisticsPartner: logisticsPartner || 'Standard',
            date: Date.now()
        };

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        // Razorpay Logic (Agar selected hai)
        if (paymentMethod === 'Razorpay') {
            const options = {
                amount: amount * 100, 
                currency: 'INR',
                receipt: newOrder._id.toString(),
            };

            razorpayInstance.orders.create(options, (error, order) => {
                if (error) return res.json({ success: false, message: error.message });
                res.json({ success: true, order, orderId: customId });
            });
        } else {
            res.json({ success: true, message: "Order Placed", orderId: customId });
        }

    } catch (error) {
        console.error("Place Order Error:", error);
        res.json({ success: false, message: "Internal Server Error" });
    }
};

// --- 5. CONTROLLER: VERIFY RAZORPAY PAYMENT ---
export const verifyRazorpay = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        // 1. Signature Verify Karein (Security Check)
        const sign = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSign = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(sign.toString())
            .digest("hex");

        if (razorpay_signature === expectedSign) {
            
            // 2. Razorpay se Order Details Fetch karein (Receipt nikalne ke liye)
            const razorpayOrder = await razorpayInstance.orders.fetch(razorpay_order_id);
            
            // 3. Database Update Karein (payment: true)
            // Note: razorpayOrder.receipt mein humne Mongo _id bheja tha placeOrder ke waqt
            const updatedOrder = await orderModel.findByIdAndUpdate(
                razorpayOrder.receipt, 
                { payment: true },
                { new: true }
            );

            if (updatedOrder) {
                // 4. Success Response
                res.json({ 
                    success: true, 
                    message: "Payment Verified & Order Updated",
                    orderId: updatedOrder.orderId 
                });
            } else {
                res.json({ success: false, message: "Order not found in database" });
            }

        } else {
            res.json({ success: false, message: "Invalid Payment Signature" });
        }
    } catch (error) {
        console.error("Razorpay Verification Error:", error);
        res.json({ success: false, message: error.message });
    }
};
// orderController.js mein ye naya function add karein

export const razorpayWebhook = async (req, res) => {
    try {
        // Razorpay se aane wala signature
        const signature = req.headers['x-razorpay-signature'];
        const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

        // Signature verify karna (Security ke liye)
        const shasum = crypto.createHmac('sha256', secret);
        shasum.update(JSON.stringify(req.body));
        const digest = shasum.digest('hex');

        if (signature === digest) {
            const event = req.body.event;

            // Jab payment successfully capture ho jaye
            if (event === 'payment.captured') {
                const { notes } = req.body.payload.payment.entity;
                
                // Humne order place karte waqt 'receipt' mein orderId bheji thi
                const orderId = req.body.payload.payment.entity.notes.orderId;

                // Database update karein
                await orderModel.findByIdAndUpdate(orderId, { payment: true });
                console.log("Webhook: Order Payment Updated to True");
            }
            res.json({ status: 'ok' });
        } else {
            res.status(400).send('Invalid signature');
        }
    } catch (error) {
        console.error("Webhook Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// --- 6. CONTROLLER: UPDATE STATUS & SEND EMAIL ---
export const updateStatus = async (req, res) => {
    try {
        const { orderId, status, trackingId, courierPartner } = req.body;

        const updatedOrder = await orderModel.findByIdAndUpdate(
            orderId, 
            { status, trackingId, courierPartner }, 
            { new: true }
        );

        if (!updatedOrder) return res.json({ success: false, message: "Order Not Found" });
const customerName = updatedOrder?.address?.shipping?.firstName || "Customer";
        const mailOptions = {
            from: `"Get Barcode Solutions" <${process.env.EMAIL_USER}>`,
            to: updatedOrder.email,
            subject: `Order Update: #${updatedOrder.orderId} is now ${status}`,
            html: `
            <div style="font-family: sans-serif; background-color: #f8fafc; padding: 40px 10px; color: #1e293b;">
                <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 20px; overflow: hidden; border: 1px solid #e2e8f0;">
                    <div style="background-color: #2563eb; padding: 30px; text-align: center; color: white;">
                        <h1 style="margin: 0; font-size: 24px; text-transform: uppercase;">Get Barcode Solutions</h1>
                    </div>
                    <div style="padding: 40px 30px;">
                        <h2 style="font-size: 20px; font-weight: 700;">Hi ${updatedOrder.address.shipping.firstName},</h2>
                        <p>Your order status has been updated to: <b style="color: #2563eb;">${status.toUpperCase()}</b></p>
                        
                        <div style="background-color: #f1f5f9; border-radius: 12px; padding: 20px; margin: 20px 0;">
                            <p style="margin: 5px 0;"><b>Order ID:</b> #${updatedOrder.orderId}</p>
                            ${trackingId ? `<p style="margin: 5px 0;"><b>Courier:</b> ${courierPartner}</p>
                                            <p style="margin: 5px 0;"><b>Tracking ID:</b> ${trackingId}</p>` : ''}
                        </div>
                        <div style="text-align: center;">
                             <a href="${process.env.FRONTEND_URL}/orders" style="background-color: #1e293b; color: #ffffff; padding: 12px 25px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">TRACK ORDER</a>
                        </div>
                    </div>
                </div>
            </div>`
        };

        await transporter.sendMail(mailOptions);
        res.json({ success: true, message: "Status Updated & Email Sent" });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// --- 7. GLOBAL FETCH CONTROLLERS ---
export const allOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({}).sort({ date: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// backend/controllers/orderController.js

export const getUserOrders = async (req, res) => {
    try {
        const { userId } = req.body;

        // .sort({ date: -1 }) ka matlab hai: Newest First
        // Agar aap createdAt use kar rahe hain toh: .sort({ createdAt: -1 })
        const orders = await orderModel.find({ userId }).sort({ date: -1 });

        res.json({ success: true, orders });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};