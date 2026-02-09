import jwt from 'jsonwebtoken';

const adminAuth = async (req, res, next) => {
    try {
        const { token } = req.headers;
        
        if (!token) {
            return res.status(401).json({ success: false, message: "Not Authorized Login Again" });
        }

        // 1. Token decode karein
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);

        // 2. CHECK: Kyunki ab humne token { email: email } karke banaya hai,
        // toh humein token_decode.email check karna padega.
        if (token_decode.email !== process.env.ADMIN_EMAIL) {
            return res.status(401).json({ success: false, message: "Not Authorized Login Again" });
        }

        // Agar sab sahi hai, toh aage badhne do
        next();

    } catch (error) {
        console.error("Auth Error:", error);
        // Agar token expire ho gaya hai, toh 401 status code bhejna zaroori hai
        res.status(401).json({ success: false, message: error.message });
    }
}

export default adminAuth;