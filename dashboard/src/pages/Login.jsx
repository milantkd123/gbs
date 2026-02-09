import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useToast } from '../context/ToastContext';
import main_logo from '/assets/images/main_logo.png';
import { ShopContext } from '../context/Shopcontext';

const Login = () => {
    const { backendUrl, setToken } = useContext(ShopContext);
    const { showToast } = useToast();
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(backendUrl + '/api/user/admin', { email, password });
            if (response.data.success) {
                setToken(response.data.token);
                showToast("Admin Authenticated", "success");
            } else {
                showToast(response.data.message, "error");
            }
        } catch (error) {
            showToast("Server Connection Error", "error");
        }
    }

    return (
        <div className='min-h-screen flex items-center justify-center bg-neutral-50 font-gilroy'>
            <div className='bg-white shadow-2xl rounded-[2.5rem] p-10 w-full max-w-md border border-neutral-100'>
                <div className='flex flex-col items-center mb-10'>
                    <img src={main_logo} className='h-20 mb-4' alt="GBS Logo" />
                    <h1 className='text-3xl font-black text-neutral-900 uppercase tracking-tighter'>Admin <span className='text-blue'>Portal</span></h1>
                    <p className='text-[10px] font-black text-neutral-400 uppercase tracking-[0.3em] mt-2'>Restricted Access Only</p>
                </div>

                <form onSubmit={onSubmitHandler} className='space-y-6'>
                    <div>
                        <p className='text-[10px] font-black uppercase text-neutral-400 mb-2 ml-1 tracking-widest'>Email Address</p>
                        <input 
                            onChange={(e) => setEmail(e.target.value)} value={email}
                            className='w-full h-14 bg-neutral-50 border border-neutral-200 rounded-2xl px-5 font-bold outline-none focus:border-blue transition-all'
                            type="email" placeholder='admin@gbs.com' required 
                        />
                    </div>
                    <div>
                        <p className='text-[10px] font-black uppercase text-neutral-400 mb-2 ml-1 tracking-widest'>Password</p>
                        <input 
                            onChange={(e) => setPassword(e.target.value)} value={password}
                            className='w-full h-14 bg-neutral-50 border border-neutral-200 rounded-2xl px-5 font-bold outline-none focus:border-blue transition-all'
                            type="password" placeholder='••••••••' required 
                        />
                    </div>
                    <button type='submit' className='w-full py-5 bg-neutral-900 text-white rounded-2xl font-black uppercase text-xs tracking-[0.3em] hover:bg-blue shadow-xl shadow-blue/10 transition-all active:scale-95'>
                        Secure Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;