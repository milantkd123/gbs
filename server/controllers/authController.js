import User from '../models/User.js';
import Order from '../models/orderModel.js'; // MUST IMPORT THIS to link orders
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import orderModel from '../models/orderModel.js'; // <--- ADD THIS LINE EXACTLY

// Helper: Send Password Reset Email with Premium Template
const sendEmail = async (email, code) => {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { 
            user: process.env.EMAIL_USER, 
            pass: process.env.EMAIL_PASS 
        },
        tls: { rejectUnauthorized: false }
    });

    await transporter.sendMail({
        from: '"Get Barcode Solutions" <support@getbarcodesolutions.com>',
        to: email,
        subject: "🔒 Password Reset Verification Code",
        html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f7fa; padding: 40px 10px; color: #334155;">
            <div style="max-width: 500px; margin: 0 auto; background-color: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);">
                
                <div style="background-color: #2563eb; padding: 40px 20px; text-align: center;">
                    <div style="background: rgba(255,255,255,0.2); width: 60px; height: 60px; border-radius: 50%; margin: 0 auto 15px; display: flex; align-items: center; justify-content: center;">
                        <span style="font-size: 30px;">🔑</span>
                    </div>
                    <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.5px; text-transform: uppercase;">
                        Get Barcode Solutions
                    </h1>
                </div>

                <div style="padding: 40px 30px; text-align: center;">
                    <h2 style="font-size: 24px; font-weight: 700; color: #1e293b; margin-top: 0;">Password Reset</h2>
                    <p style="font-size: 16px; line-height: 1.6; color: #64748b; margin-bottom: 30px;">
                        We received a request to reset your password. Use the verification code below to proceed.
                    </p>

                    <div style="background-color: #f8fafc; border: 2px dashed #e2e8f0; border-radius: 16px; padding: 25px; margin-bottom: 30px;">
                        <p style="font-size: 12px; font-weight: 800; color: #94a3b8; text-transform: uppercase; margin-bottom: 10px; letter-spacing: 1px;">
                            Your 6-Digit Code
                        </p>
                        <h1 style="letter-spacing: 12px; color: #2563eb; font-size: 42px; margin: 0; font-weight: 900; padding-left: 12px;">
                            ${code}
                        </h1>
                    </div>

                    <p style="font-size: 13px; color: #94a3b8;">
                        This code is valid for <strong>15 minutes</strong>.<br>
                        If you didn't request this, you can safely ignore this email.
                    </p>
                </div>

                <div style="background-color: #f8fafc; padding: 25px; text-align: center; border-top: 1px solid #f1f5f9;">
                    <p style="font-size: 12px; color: #cbd5e1; margin: 0;">
                        Secure Verification by Get Barcode Solutions<br>
                        Valsad, Gujarat, India
                    </p>
                </div>
            </div>
        </div>
        `,
    });
};

// --- DIRECT SIGNUP (NO VERIFICATION + CLAIM ORDERS) ---
export const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // 1. Check if email is already taken
        const exists = await User.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "User already exists" });
        }

        // 2. Hash Password and Create User immediately
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // 3. --- THE CLAIM LOGIC ---
        // Link any previous guest orders (where userId is null/undefined) to this new user
        await Order.updateMany(
            { email: email, userId: { $in: [null, undefined, ""] } }, 
            { $set: { userId: user._id } }
        );

        // 4. Generate Token and Login automatically
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        
        res.json({ 
            success: true, 
            token, 
            name: user.name, 
            message: "Account created and past orders synced!" 
        });

    } catch (e) {
        res.json({ success: false, message: "Signup failed. Please try again." });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.json({ success: false, message: "Invalid credentials" });
        }

        // --- CRITICAL: LINK GUEST ORDERS ON LOGIN ---
        // This finds orders where email matches but userId is still empty
        await orderModel.updateMany(
            { email: email, userId: { $in: [null, undefined, ""] } }, 
            { $set: { userId: user._id } }
        );

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        res.json({ success: true, token, name: user.name });
    } catch (e) { 
        res.json({ success: false, message: e.message }); 
    }
};

// --- FORGOT PASSWORD ---
export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "User not found with this email" });
        }

        const code = Math.floor(100000 + Math.random() * 900000).toString();
        user.resetCode = code;
        user.resetCodeExpires = Date.now() + 15 * 60 * 1000; 
        
        await user.save();
        await sendEmail(email, code);

        res.json({ success: true, message: "Reset code sent to email" });
    } catch (e) {
        res.json({ success: false, message: "Error sending email." });
    }
};

// --- RESET PASSWORD ---
export const resetPassword = async (req, res) => {
    try {
        const { email, code, newPassword } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "User not found with this email" });
        }

        if (user.resetCode !== code) {
            return res.json({ success: false, message: "Invalid verification code" });
        }

        if (user.resetCodeExpires < Date.now()) {
            return res.json({ success: false, message: "Code has expired" });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        user.resetCode = null;
        user.resetCodeExpires = null;
        await user.save();

        res.json({ success: true, message: "Password updated successfully!" });

    } catch (e) {
        res.json({ success: false, message: e.message });
    }
};

export const getUserDetails = async (req, res) => {
    try {
        const userId = req.userId; // Provided by fixed authUser middleware
        const user = await userModel.findById(userId);

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        // Check if addressData exists, otherwise send empty object
        const savedAddress = user.addressData || {};
        
        console.log("Sending to frontend:", savedAddress); // Check your server terminal
        res.json({ success: true, addressData: savedAddress });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const allUsers = async (req, res) => {
    try {
        const registeredUsers = await User.find({}).select("-password");
        const orders = await orderModel.find({});

        const customerMap = new Map();

        // 1. Registered Users add karein
        registeredUsers.forEach(u => {
            customerMap.set(u.email.toLowerCase(), {
                name: u.name,
                email: u.email.toLowerCase()
            });
        });

        // 2. Orders se Guest Buyers add karein
        orders.forEach(order => {
            const email = order.email?.toLowerCase();
            if (!email) return;

            if (!customerMap.has(email)) {
                const firstName = order.formData?.firstName || order.address?.shipping?.firstName || "";
                const lastName = order.formData?.lastName || order.address?.shipping?.lastName || "";
                customerMap.set(email, {
                    name: `${firstName} ${lastName}`.trim() || "Guest Customer",
                    email: email
                });
            }
        });

        const finalCustomers = Array.from(customerMap.values());
        res.json({ success: true, users: finalCustomers });
        
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

export const adminLogin = async (req, res) => {
    try {
        // 1. req.body se data nikaalein (Yahin se email aur password milte hain)
        const { email, password } = req.body;

        // 2. Credentials check karein
        // adminLogin function ke andar
if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
    
    // FIX: Payload ko object banaya { email }
    const token = jwt.sign(
        { email: email }, 
        process.env.JWT_SECRET, 
        { expiresIn: '31d' } 
    );
    
    return res.json({ success: true, token });
} else {
            return res.json({ success: false, message: "Invalid Admin Credentials" });
        }

    } catch (error) {
        console.error("Login Error:", error);
        return res.json({ success: false, message: error.message });
    }
}



