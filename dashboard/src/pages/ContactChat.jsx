import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Building, MessageSquare, ExternalLink, X, ArrowRight, Zap } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';
import { useToast } from '../context/ToastContext.jsx';

const ContactChat = () => {
  const { backendUrl, token } = useContext(ShopContext);
  const { showToast } = useToast();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMessage, setViewMessage] = useState(null);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${backendUrl}/api/contact/list`, {
        headers: { token }
      });
      if (response.data.success) {
        setMessages(response.data.messages.reverse());
      }
    } catch (error) {
      showToast("Inbox sync failed", 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (token) fetchMessages(); }, [token]);

  const filtered = messages.filter(m =>
    m.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className='relative font-gilroy h-full flex flex-col overflow-hidden'>

      {/* --- BACKGROUND DECOR --- */}
      <div className='absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue/5 rounded-full blur-[120px] pointer-events-none' />
      <div className='absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue/10 rounded-full blur-[100px] pointer-events-none' />

      {/* --- HEADER SECTION --- */}
      <div className='relative lg:p-12 p-6 lg:px-32 flex flex-col md:flex-row md:items-end justify-between gap-6'>
        <div className='space-y-2'>
          <div className='flex items-center gap-2 mb-2'>
            <div className='p-2 bg-blue text-white rounded-lg shadow-lg shadow-blue/20'>
              <Zap size={16} fill="currentColor" />
            </div>
            <span className='text-[10px] font-black uppercase tracking-[0.4em] text-blue'>Live Support</span>
          </div>
          <h1 className='text-5xl md:text-7xl font-black text-blue tracking-tighter uppercase leading-none'>
            GBS <span className='text-blue'>Inbox</span>
          </h1>
          <p className='text-neutral-400 font-bold text-sm tracking-wide'>Manage client inquiries and project leads.</p>
        </div>


      </div>

      {/* --- MESSAGES CONTENT --- */}
      <div className='relative flex-1 px-6 lg:px-32 pb-20'>
        {loading ? (
          <div className='h-96 flex flex-col items-center justify-center gap-4'>
            <div className='w-12 h-12 border-4 border-blue border-t-transparent rounded-full animate-spin' />
            <p className='text-[10px] font-black uppercase tracking-widest text-neutral-400'>Establishing Connection...</p>
          </div>
        ) : (
          <motion.div layout className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8'>
            <AnimatePresence>
              {filtered.map((msg, index) => (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  key={msg._id}
                  className='group relative bg-white border border-neutral-100 p-8 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-blue/10 hover:-translate-y-2 transition-all duration-500 flex flex-col h-[380px]'
                >
                  <div className='flex-1 overflow-hidden'>
                    <div className='flex justify-between items-center mb-6'>
                      <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 rounded-2xl bg-neutral-900 flex items-center justify-center text-white shadow-lg'>
                          <Building size={18} />
                        </div>
                        <span className='text-[9px] font-black uppercase tracking-widest text-neutral-400'>{msg.company ? "Business" : "Personal"}</span>
                      </div>
                      <div className='w-2 h-2 rounded-full bg-blue animate-pulse' />
                    </div>

                    <h2 className='text-2xl font-black text-neutral-900 uppercase tracking-tight mb-2 line-clamp-1 group-hover:text-blue transition-colors'>
                      {msg.company || msg.name || "Enquiry"}
                    </h2>

                    <div className='flex flex-col gap-1 mb-6'>
                      <span className='text-xs font-bold text-neutral-400 flex items-center gap-2'><Mail size={12} className='text-blue' /> {msg.email}</span>
                      <span className='text-xs font-bold text-neutral-400 flex items-center gap-2'><Phone size={12} className='text-blue' /> {msg.phone}</span>
                    </div>

                    <div className='relative'>
                      <div className='absolute -left-4 top-0 w-1 h-full bg-blue/10 rounded-full' />
                      <p className='text-sm font-medium text-neutral-500 leading-relaxed line-clamp-4'>
                        {msg.message}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setViewMessage(msg)}
                    className='mt-8 w-full py-5 bg-neutral-50 text-neutral-900 rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] flex items-center justify-center gap-3 group-hover:bg-blue group-hover:text-white transition-all duration-300'
                  >
                    Details <ArrowRight size={14} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && filtered.length === 0 && (
          <div className='h-96 flex flex-col items-center justify-center opacity-30'>
            <MessageSquare size={48} className='mb-4' />
            <p className='text-sm font-black uppercase tracking-widest'>Empty Inbox</p>
          </div>
        )}
      </div>

      {/* --- PREMIUM MODAL --- */}
      <AnimatePresence>
        {viewMessage && (
          <div className='fixed inset-0 z-[100] flex items-center justify-center p-6'>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setViewMessage(null)} className='absolute inset-0 bg-neutral-900/40 backdrop-blur-xl' />

            <motion.div initial={{ y: 50, opacity: 0, scale: 0.95 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 50, opacity: 0, scale: 0.95 }}
              className='relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden'
            >
              <div className='p-10 pb-0 flex justify-between items-start'>
                <div>
                  <span className='text-[10px] font-black text-blue uppercase tracking-widest bg-blue/5 px-3 py-1 rounded-md'>Full Inquiry</span>
                  <h2 className='text-4xl font-black text-neutral-900 uppercase tracking-tighter mt-3'>{viewMessage.company || viewMessage.name}</h2>
                </div>
                <button onClick={() => setViewMessage(null)} className='p-4 bg-neutral-100 text-neutral-900 rounded-full hover:bg-neutral-900 hover:text-white transition-all cursor-pointer'><X size={20} /></button>
              </div>

              <div className='p-10 space-y-8'>
                <div className='grid grid-cols-2 gap-6'>
                  <div className='space-y-1'>
                    <p className='text-[10px] font-black text-neutral-300 uppercase tracking-widest'>Email Address</p>
                    <p className='font-bold text-neutral-900'>{viewMessage.email}</p>
                  </div>
                  <div className='space-y-1'>
                    <p className='text-[10px] font-black text-neutral-300 uppercase tracking-widest'>Contact Number</p>
                    <p className='font-bold text-neutral-900'>{viewMessage.phone}</p>
                  </div>
                </div>

                <div className='p-8 bg-neutral-50 rounded-[2rem] border border-neutral-100 relative'>
                  <div className='absolute top-[-10px] left-8 px-4 py-1 bg-white border border-neutral-100 rounded-full text-[9px] font-black uppercase text-neutral-400'>The Message</div>
                  <p className='text-neutral-600 font-bold leading-relaxed text-lg'>{viewMessage.message}</p>
                </div>

                <div className='flex gap-4'>
                  <a href={`mailto:${viewMessage.email}`} className='flex-1 py-6 bg-neutral-900 text-white rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest text-center hover:bg-blue shadow-xl shadow-neutral-900/10 transition-all'>Send Reply</a>
                  <a href={`tel:${viewMessage.phone}`} className='flex-1 py-6 bg-white border-2 border-neutral-900 text-neutral-900 rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest text-center hover:bg-neutral-900 hover:text-white transition-all'>Call Client</a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactChat;