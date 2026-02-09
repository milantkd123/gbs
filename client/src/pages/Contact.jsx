import React, { useState, useContext } from 'react'; // Added useContext
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext'; // Import your toast
import { ShopContext } from '../context/Shopcontext';

const Contact = () => {
  const { backendUrl } = useContext(ShopContext); // Get backend URL
  const { showToast } = useToast(); // Initialize toast

  const [formData, setFormData] = useState({
    company: '',
    email: '',
    phone: '',
    message: ''
  });

  const whatsappNumber = "9978969978";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // --- UPDATED: DATABASE SUBMISSION ---
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // 1. Send data to your backend API
      const response = await fetch(`${backendUrl}/api/contact/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        showToast("Message sent Thank you!", "success");
      
        setFormData({ company: '', email: '', phone: '', message: '' });
      } else {
        showToast(result.message || "Failed to save message", "error");
      }
    } catch (error) {
      console.error(error);
      showToast("Server error. Please try again later.", "error");
    }
  };

  const containerVars = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1 
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="bg-white min-h-screen pt-24 pb-20 px-2 md:px-0 font-gilroy overflow-hidden">
      <motion.div 
        variants={containerVars}
        initial="hidden"
        animate="visible"
        className="max-w-[1000px] mx-auto"
      >
        {/* --- HEADER --- */}
        <motion.div variants={itemVars} className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black text-neutral-900 uppercase tracking-tighter italic">
            Let's <span className="text-blue">Connect.</span>
          </h1>
          <p className="text-neutral-500 mt-4 text-lg font-medium italic">
            Have a question or need a quote? Just fill out the form below.
          </p>
        </motion.div>

        {/* --- CONTACT FORM --- */}
        <motion.div variants={itemVars} className="relative">
          <div className="absolute -inset-4 bg-blue-50 rounded-[3rem] -z-10 blur-2xl opacity-50" />
          <form 
            onSubmit={handleFormSubmit} 
            className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-neutral-100 space-y-6"
          >
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest ml-1">Company Name</label>
              <input 
                type="text" name="company" required 
                value={formData.company} // Controlled component
                onChange={handleChange}
                className="w-full bg-neutral-50 border border-transparent focus:border-blue focus:bg-white p-4 rounded-2xl outline-none transition-all font-semibold text-neutral-800" 
                placeholder="Where do you work?"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest ml-1">Email Address</label>
                <input 
                  type="email" name="email" required 
                  value={formData.email} // Controlled component
                  onChange={handleChange}
                  className="w-full bg-neutral-50 border border-transparent focus:border-blue focus:bg-white p-4 rounded-2xl outline-none transition-all font-semibold text-neutral-800" 
                  placeholder="hello@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest ml-1">Phone Number</label>
                <input 
                  type="tel" name="phone" required 
                  value={formData.phone} // Controlled component
                  onChange={handleChange}
                  className="w-full bg-neutral-50 border border-transparent focus:border-blue focus:bg-white p-4 rounded-2xl outline-none transition-all font-semibold text-neutral-800" 
                  placeholder="Your contact number"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest ml-1">How can we help?</label>
              <textarea 
                name="message" rows="4" required 
                value={formData.message} // Controlled component
                onChange={handleChange}
                className="w-full bg-neutral-50 border border-transparent focus:border-blue focus:bg-white p-4 rounded-2xl outline-none transition-all font-semibold text-neutral-800 resize-none" 
                placeholder="Tell us what you're looking for..."
              />
            </div>

            <motion.button 
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-5 bg-neutral-900 text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:bg-blue shadow-xl transition-all cursor-pointer"
            >
              Send Message —
            </motion.button>
          </form>
        </motion.div>

        {/* Support Cards remain the same... */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div variants={itemVars} whileHover={{ y: -5 }} className="bg-neutral-50 p-10 rounded-[2.5rem] border border-neutral-100 flex flex-col items-center md:items-start text-center md:text-left transition-all hover:bg-white hover:shadow-xl">
            <span className="text-[10px] font-black text-blue uppercase tracking-[0.4em] mb-4">Phone Support</span>
            <a href={`tel:+91${whatsappNumber}`} className="text-xl md:text-2xl font-black text-neutral-900 tracking-tighter hover:text-blue transition-colors">+91 {whatsappNumber}</a>
            <p className="mt-2 text-xs font-bold text-neutral-400 uppercase tracking-widest italic">Fast Response</p>
          </motion.div>

          <motion.div variants={itemVars} whileHover={{ y: -5 }} className="bg-neutral-50 p-10 rounded-[2.5rem] border border-neutral-100 flex flex-col items-center md:items-start text-center md:text-left transition-all hover:bg-white hover:shadow-xl">
            <span className="text-[10px] font-black text-blue uppercase tracking-[0.4em] mb-4">Our Presence</span>
            <a href='https://maps.google.com' target="_blank" className="text-xl hover:text-blue md:text-2xl font-black text-neutral-900 tracking-tighter leading-tight italic">VALSAD • PARDI <br /> GUJARAT</a>
            <p className="mt-2 text-xs font-bold text-neutral-400 uppercase tracking-widest italic">Visit Today</p>
          </motion.div>

          <motion.div variants={itemVars} whileHover={{ y: -5 }} className="bg-neutral-50 p-10 rounded-[2.5rem] border border-neutral-100 flex flex-col items-center md:items-start text-center md:text-left transition-all hover:bg-white hover:shadow-xl">
            <span className="text-[10px] font-black text-blue uppercase tracking-[0.4em] mb-4">Email Inquiry</span>
            <a href="mailto:getbarcodesolutions@gmail.com" className="text-xl md:text-2xl font-black text-neutral-900 tracking-tighter hover:text-blue transition-colors break-all">getbarcodesolutions@gmail.com</a>
            <p className="mt-2 text-xs font-bold text-neutral-400 uppercase tracking-widest italic">Quick Support</p>
          </motion.div>
        </div>

        <motion.p variants={itemVars} className="text-center text-[10px] font-bold text-neutral-300 uppercase tracking-[0.6em] mt-24 italic">
          Get Barcode Solutions • Precision Excellence
        </motion.p>
      </motion.div>

      {/* Map iframe... */}
    </div>
  );
};

export default Contact;