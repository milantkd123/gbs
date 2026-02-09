import contactModel from "../models/contactModel.js";

// Function to add a new contact inquiry
export const addInquiry = async (req, res) => {
    try {
        const { company, email, phone, message } = req.body;

        // Basic validation
        if (!company || !email || !phone || !message) {
            return res.json({ success: false, message: "All fields are required" });
        }

        const contactData = {
            company,
            email,
            phone,
            message,
            date: Date.now()
        };

        const newInquiry = new contactModel(contactData);
        await newInquiry.save();

        res.json({ success: true, message: "Inquiry saved successfully!" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

// Function to get all inquiries (For your Admin Panel later)
export const listMessages = async (req, res) => {
    try {
        const messages = await contactModel.find({});
        res.json({ success: true, messages });
    } catch (error) {
        console.log("Backend Error:", error);
        res.json({ success: false, message: error.message });
    }
}
