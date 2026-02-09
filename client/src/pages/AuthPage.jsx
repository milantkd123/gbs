import React, { useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User as UserIcon, ArrowRight, RefreshCw, ShieldCheck, KeyRound, Loader2, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShopContext } from '../context/Shopcontext';
import { useToast } from '../context/ToastContext';

const AuthPage = () => {
    const [mode, setMode] = useState('LOGIN');
    const [formData, setFormData] = useState({ name: '', email: '', password: '', code: '', newPassword: '' });
    const [captchaCode, setCaptchaCode] = useState('');
    const [captchaInput, setCaptchaInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);

    const navigate = useNavigate();
    const { showToast } = useToast();
    const { setToken, token, backendUrl } = useContext(ShopContext);

    const generateCaptcha = () => {
        const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let result = "";
        for (let i = 0; i < 6; i++) result += chars.charAt(Math.floor(Math.random() * chars.length));
        setCaptchaCode(result);
        setCaptchaInput('');
    };

    useEffect(() => { generateCaptcha(); }, [mode]);
    useEffect(() => { if (token) navigate('/orders'); }, [token, navigate]);

    const handleAction = async () => {
        const { name, email, password, code, newPassword } = formData;

        if ((mode === 'LOGIN' || mode === 'SIGNUP') && captchaInput !== captchaCode) {
            showToast("Captcha mismatch! Try again.", "error");
            generateCaptcha();
            return;
        }

        setLoading(true);
        try {
            let res;
            if (mode === 'LOGIN') {
                res = await axios.post(backendUrl + '/api/user/login', { email, password });
            } else if (mode === 'SIGNUP') {
                res = await axios.post(backendUrl + '/api/user/register', { name, email, password });
            } else if (mode === 'FORGOT') {
                res = await axios.post(backendUrl + '/api/user/forgot-password', { email });
            } else if (mode === 'RESET') {
                res = await axios.post(backendUrl + '/api/user/reset-password', { email, code, newPassword });
            }

            if (res.data.success) {
                if (mode === 'LOGIN' || mode === 'SIGNUP') {
                    setToken(res.data.token);
                    showToast(mode === 'LOGIN' ? "Welcome back!" : "Account created! Welcome.", "success");
                    navigate('/orders');
                } else if (mode === 'FORGOT') {
                    setMode('RESET');
                    showToast("Code sent to your email!", "success");
                } else if (mode === 'RESET') {
                    setMode('LOGIN');
                    showToast("Password updated! Please login.", "success");
                }
            } else {
                showToast(res.data.message, "error");
                if (mode === 'LOGIN' || mode === 'SIGNUP') generateCaptcha();
            }
        } catch (err) {
            showToast("Server error. Please try later.", "error");
        } finally {
            setLoading(false);
        }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const inputFade = {
        hidden: { opacity: 0, x: -10 },
        show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    return (
        <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center pt-28 pb-28 px-2 sm:p-6 font-gilroy text-neutral-900">
            {/* Optimized card width and padding for small screens */}
            <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-[420px] bg-white border border-neutral-100 rounded-[2.5rem] sm:rounded-[3.5rem] p-6 sm:p-10 shadow-[0_40px_100px_rgba(0,0,0,0.03)]"
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={mode}
                        variants={staggerContainer}
                        initial="hidden"
                        animate="show"
                        exit={{ opacity: 0, scale: 0.9 }}
                    >

                        <header className="mb-8 sm:mb-10 text-center">
                            <motion.h1 layout className="text-2xl sm:text-3xl text-blue font-black tracking-tighter uppercase leading-none">
                                {mode === 'LOGIN' ? 'Welcome Back' : mode === 'SIGNUP' ? 'Join Us' : mode === 'FORGOT' ? 'Recovery' : 'New Pass'}
                            </motion.h1>
                            <motion.p layout className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.4em] text-neutral-400 mt-3 sm:mt-4">
                                {mode === 'LOGIN' ? 'Enter Details' : mode === 'SIGNUP' ? 'Start Your Journey' : 'Identity Check'}
                            </motion.p>
                        </header>

                        <div className="space-y-3 sm:space-y-4">
                            {mode === 'SIGNUP' && (
                                <motion.div variants={inputFade} className="relative group">
                                    <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 size-3.5 sm:size-4 text-neutral-300 group-focus-within:text-neutral-900 transition-colors" />
                                    <input placeholder="Full Name" className="w-full py-4 sm:py-5 pl-12 sm:pl-14 pr-6 bg-neutral-50 rounded-xl sm:rounded-2xl outline-none font-bold focus:bg-white border-2 border-transparent focus:border-neutral-100 transition-all text-sm sm:text-base" onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                </motion.div>
                            )}

                            {mode !== 'RESET' && (
                                <motion.div variants={inputFade} className="relative group">
                                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 size-3.5 sm:size-4 text-neutral-300 group-focus-within:text-neutral-900 transition-colors" />
                                    <input placeholder="Email Address" className="w-full py-4 sm:py-5 pl-12 sm:pl-14 pr-6 bg-neutral-50 rounded-xl sm:rounded-2xl outline-none font-bold focus:bg-white border-2 border-transparent focus:border-neutral-100 transition-all text-sm sm:text-base" onChange={e => setFormData({ ...formData, email: e.target.value })} />
                                </motion.div>
                            )}

                            {(mode === 'LOGIN' || mode === 'SIGNUP') && (
                                <motion.div variants={inputFade} className="relative group">
                                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 size-3.5 sm:size-4 text-neutral-300 group-focus-within:text-neutral-900 transition-colors" />
                                    <input
                                        type={showPass ? "text" : "password"}
                                        placeholder="Password"
                                        className="w-full py-4 sm:py-5 pl-12 sm:pl-14 pr-12 sm:pr-14 bg-neutral-50 rounded-xl sm:rounded-2xl outline-none font-bold focus:bg-white border-2 border-transparent focus:border-neutral-100 transition-all text-sm sm:text-base"
                                        onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    />
                                    <button onClick={() => setShowPass(!showPass)} className="absolute cursor-pointer right-5 top-1/2 -translate-y-1/2 text-neutral-300 hover:text-neutral-900 transition-colors">
                                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </motion.div>
                            )}

                            {mode === 'RESET' && (
                                <motion.div variants={staggerContainer} initial="hidden" animate="show" className="space-y-3 sm:space-y-4">
                                    <motion.div variants={inputFade} className="relative group">
                                        <ShieldCheck className="absolute left-5 top-1/2 -translate-y-1/2 size-3.5 sm:size-4 text-neutral-300 group-focus-within:text-neutral-900 transition-colors" />
                                        <input placeholder="6-Digit Code" className="w-full py-4 sm:py-5 pl-12 sm:pl-14 pr-6 bg-neutral-50 rounded-xl sm:rounded-2xl outline-none font-black tracking-[0.5em] text-center text-sm sm:text-base" onChange={e => setFormData({ ...formData, code: e.target.value })} />
                                    </motion.div>
                                    <motion.div variants={inputFade} className="relative group">
                                        <KeyRound className="absolute left-5 top-1/2 -translate-y-1/2 size-3.5 sm:size-4 text-neutral-300 group-focus-within:text-neutral-900 transition-colors" />
                                        <input
                                            type={showPass ? "text" : "password"}
                                            placeholder="New Password"
                                            className="w-full py-4 sm:py-5 pl-12 sm:pl-14 pr-12 sm:pr-14 bg-neutral-50 rounded-xl sm:rounded-2xl outline-none font-bold focus:bg-white border-2 border-transparent focus:border-neutral-100 transition-all text-sm sm:text-base"
                                            onChange={e => setFormData({ ...formData, newPassword: e.target.value })}
                                        />
                                        <button onClick={() => setShowPass(!showPass)} className="absolute cursor-pointer right-5 top-1/2 -translate-y-1/2 text-neutral-300 hover:text-neutral-900 transition-colors">
                                            {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                    </motion.div>
                                </motion.div>
                            )}

                            {(mode === 'LOGIN' || mode === 'SIGNUP') && (
                                <motion.div variants={inputFade} className="pt-2 sm:pt-4 space-y-3 sm:space-y-4">
                                    <div className="flex items-center justify-between bg-blue rounded-xl sm:rounded-2xl p-2 px-4 sm:px-5 h-12 sm:h-14 relative overflow-hidden group">
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                        <span className="text-white tracking-[0.4em] text-base sm:text-lg relative z-10 select-none">{captchaCode}</span>
                                        <motion.button whileHover={{ rotate: 180 }} transition={{ type: "spring", stiffness: 200 }} onClick={generateCaptcha} className="p-2 bg-white cursor-pointer rounded-lg sm:rounded-xl relative z-10 hover:bg-white/70 transition-colors">
                                            <RefreshCw size={14} className="text-blue" />
                                        </motion.button>
                                    </div>
                                    <input value={captchaInput} onChange={(e) => setCaptchaInput(e.target.value)} placeholder="Enter Captcha" className="w-full py-3.5 sm:py-4 px-6 bg-neutral-50 rounded-xl sm:rounded-2xl outline-none font-bold text-center text-sm focus:bg-white border-2 border-transparent focus:border-neutral-100 transition-all" />
                                </motion.div>
                            )}
                        </div>

                        <motion.button
                            layout
                            disabled={loading}
                            onClick={handleAction}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full mt-6 sm:mt-8 cursor-pointer py-5 sm:py-6 bg-blue text-white rounded-[1.5rem] sm:rounded-[2rem] font-black uppercase tracking-widest text-[10px] sm:text-[11px] flex items-center justify-center gap-3 shadow-xl shadow-neutral-100 overflow-hidden relative"
                        >
                            <AnimatePresence mode="wait">
                                {loading ? (
                                    <motion.div
                                        key="loading"
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -20, opacity: 0 }}
                                        className="flex items-center gap-3"
                                    >
                                        <Loader2 className="animate-spin" size={16} />
                                        <span>Authenticating</span>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="text"
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -20, opacity: 0 }}
                                        className="flex items-center gap-3"
                                    >
                                        {mode === 'LOGIN' ? 'Secure Login' : mode === 'SIGNUP' ? 'Register Now' : 'Update Password'}
                                        <ArrowRight size={14} />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.button>

                        <footer className="mt-6 sm:mt-8 text-center space-y-3 sm:space-y-4">
                            {mode === 'LOGIN' && (
                                <motion.p
                                    layout
                                    onClick={() => setMode('FORGOT')}
                                    className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest cursor-pointer text-neutral-400 hover:text-blue transition-colors"
                                >
                                    Forgot Password?
                                </motion.p>
                            )}
                            <motion.p layout className="text-[10px] sm:text-[11px] font-bold text-neutral-500">
                                {mode === 'LOGIN' ? "New around here? " : "Already joined? "}
                                <span
                                    onClick={() => { setMode(mode === 'LOGIN' ? 'SIGNUP' : 'LOGIN'); setShowPass(false); }}
                                    className="text-blue cursor-pointer underline underline-offset-8 font-black decoration-neutral-100 hover:decoration-neutral-900 transition-all"
                                >
                                    {mode === 'LOGIN' ? 'Signup' : 'Login'}
                                </span>
                            </motion.p>
                        </footer>

                    </motion.div>
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default AuthPage;



