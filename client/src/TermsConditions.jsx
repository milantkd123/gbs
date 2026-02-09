import React from 'react';
import { motion } from 'framer-motion';
import { Gavel, UserCheck, CreditCard, Truck, Mail } from 'lucide-react';

const TermsConditions = () => {
    return (
        <div className="bg-white min-h-screen pt-28 pb-24 px-4 md:px-10 font-gilroy text-neutral-900">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-[1000px] mx-auto"
            >
                {/* Header Section */}
                <header className="border-l-8 border-neutral-900 pl-6 mb-16">
                    <h1 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter">Terms</h1>
                    <p className="text-blue font-black uppercase tracking-[0.3em] text-[10px] mt-2 italic">
                        Get Barcode Solutions • Official Commercial Agreement
                    </p>
                </header>

                <div className="space-y-16">
                    <p className="text-lg font-medium text-neutral-600 leading-relaxed">
                        Welcome to <span className="text-neutral-900 font-black">Get Barcode Solutions</span>.
                        By accessing or using <a href='/' className="text-blue font-bold">getbarcodesolutions.com</a>,
                        you agree to be bound by the following Terms & Conditions.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                        {/* 01. Nature of Business */}
                        <section className="space-y-4">
                            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-neutral-400 border-b pb-2 flex items-center gap-2">
                                <Gavel size={14} /> 01. Nature of Business
                            </h2>
                            <p className="text-sm font-bold text-neutral-700">We specialize in industrial-grade labeling equipment including:</p>
                            <ul className="space-y-2 text-sm font-black uppercase tracking-widest text-neutral-900">
                                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-blue rounded-full" /> Barcode labels</li>
                                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-blue rounded-full" /> Thermal transfer ribbons</li>
                                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-blue rounded-full" /> Label printers</li>
                                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-blue rounded-full" /> Related hardware solutions</li>
                            </ul>
                        </section>

                        {/* 02. User Accounts */}
                        <section className="space-y-4">
                            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-neutral-400 border-b pb-2 flex items-center gap-2">
                                <UserCheck size={14} /> 02. User Accounts
                            </h2>
                            <ul className="space-y-3 text-sm text-neutral-700 font-medium">
                                <li>• Users must create an account to place orders and access Tax Invoices.</li>
                                <li>• You are responsible for account security and password confidentiality.</li>
                                <li>• Accurate business and GST information is required for legal documentation.</li>
                                <li>• Accounts may be suspended if misused or for fraudulent activities.</li>
                            </ul>
                        </section>

                        {/* 03. Pricing & Payments */}
                        <section className="space-y-4">
                            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-neutral-400 border-b pb-2 flex items-center gap-2">
                                <CreditCard size={14} /> 03. Pricing & Payments
                            </h2>
                            <ul className="space-y-3 text-sm text-neutral-700 font-medium">
                                <li>• All prices are listed in <span className="font-black text-neutral-900">INR (₹)</span>.</li>
                                <li>• Secure payments are processed via <span className="font-black text-blue">Razorpay</span>.</li>
                                <li>• Multiple payment methods (UPI, Cards, Net Banking) are supported.</li>
                                <li>• GBS is not responsible for gateway failures or bank processing delays.</li>
                            </ul>
                        </section>

                        {/* 04. Shipping & Delivery */}
                        <section className="space-y-4">
                            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-neutral-400 border-b pb-2 flex items-center gap-2">
                                <Truck size={14} /> 04. Shipping & Delivery
                            </h2>
                            <ul className="space-y-3 text-sm text-neutral-700 font-medium">
                                <li>• Delivery is managed via verified third-party courier partners.</li>
                                <li>• Delivery times vary based on location and stock availability.</li>
                                <li>• GBS is not liable for delays caused by logistics partners beyond our control.</li>
                                <li>• <span className="font-bold">Subject to Valsad Jurisdiction.</span></li>
                            </ul>
                        </section>
                    </div>

                    {/* Footer Contact */}
                    <section className="bg-neutral-900 text-white rounded-[2.5rem] p-10 mt-16 shadow-2xl shadow-blue-100">
                        <h2 className="text-xl font-black uppercase italic tracking-tight mb-6 flex items-center gap-3">
                            <Mail className="text-blue" /> Contact Information
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <p className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] mb-1">Email Support</p>
                                <a href={`mailto:getbarcodesolutions@gmail.com`} className="text-lg font-bold">getbarcodesolutions@gmail.com</a>

                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] mb-1">Phone Support</p>
                                <a href={`tel:+91 9978 96 9978`} className="text-lg font-bold">+91 99789 69978</a>

                            </div>
                        </div>
                        <p className="mt-10 pt-6 border-t border-neutral-800 text-[10px] font-black uppercase tracking-[0.4em] text-neutral-500">
                            © 2026 Get Barcode Solutions • Valsad, Gujarat
                        </p>
                    </section>
                </div>
            </motion.div>
        </div>
    );
};

export default TermsConditions;