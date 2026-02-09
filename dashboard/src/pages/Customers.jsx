import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, UserCheck, Mail } from 'lucide-react';
import { ShopContext } from '../context/Shopcontext';
import { useToast } from '../context/ToastContext.jsx';
import search_icon from '/assets/svg/search_icon.svg';

const Customers = () => {
  const { backendUrl, token } = useContext(ShopContext);
  const { showToast } = useToast();

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // --- Fetching Logic (Logins + Guest Buyers) ---
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${backendUrl}/api/user/all-users`, {
        headers: { token }
      });
      if (response.data.success) {
        setCustomers(response.data.users);
      }
    } catch (error) {
      showToast("Failed to sync GBS Database", 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchCustomers();
  }, [token]);

  const filteredCustomers = customers.filter(user =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className='relative font-gilroy h-full flex flex-col'>
      {/* HEADER SECTION */}
      <div className='lg:p-10 p-5 lg:px-30 flex-shrink-0'>
        <div className='flex flex-col gap-2'>
          <h1 className='md:text-5xl text-4xl text-blue font-bold tracking-tighter uppercase'>Customer Records</h1>
          <h1 className='text-neutral-500 md:text-md text-xs tracking-wide uppercase font-bold'>Verified User Database</h1>
        </div>
      </div>

      {/* SEARCH & TABLE SECTION - h-150 added as requested in your design */}
      <div className='flex justify-center items-start h-120 md:px-0 sm:px-3 px-1 pb-10'>
        <div className='h-150 2xl:w-400 xl:w-280 lg:w-190 md:w-175 w-full bg-white rounded-lg shadow-xl sm:p-2 p-1 border border-neutral-200'>
          <div className='h-full flex flex-col gap-3 sm:p-3 p-1 w-full rounded-lg overflow-hidden'>

            {/* Search Input */}
            <div className='h-12 flex-shrink-0 flex items-center px-5 rounded-lg border border-neutral-300 bg-neutral-50'>
              <div className='flex items-center gap-4 w-full'>
                <img className='sm:h-5 h-4' src={search_icon} alt="" />
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className='outline-none w-full bg-transparent font-bold text-sm'
                  type="text"
                  placeholder='Search by Name or Email...'
                />
              </div>
            </div>

            {/* TABLE CONTAINER - INTERNAL SCROLL ONLY */}
            <div className='flex-1 w-full overflow-hidden rounded-lg border border-neutral-300 flex flex-col'>
              
              {/* FIXED TABLE HEADER */}
              <div className='flex-shrink-0 border-b text-xs md:text-[14px] bg-neutral-50 text-neutral-500 font-black uppercase tracking-widest p-4 grid grid-cols-[50%_50%]'>
                <div className='flex items-center gap-2'><UserCheck size={14} /> Full Name</div>
                <div className='flex items-center gap-2'><Mail size={14} /> Email Address</div>
              </div>

              {/* SCROLLABLE ROWS SECTION */}
              <div className='flex-1 overflow-y-auto overflow-x-auto scrollbar-hide bg-white'>
                {loading ? (
                  <div className='p-20 text-center text-neutral-400 font-bold uppercase tracking-tighter'>Syncing GBS Accounts...</div>
                ) : filteredCustomers.length > 0 ? (
                  filteredCustomers.map((user, index) => (
                    <div key={index} className='min-w-[700px] border-b text-[14px] md:text-[16px] bg-white hover:bg-neutral-50 transition-colors border-neutral-100 p-4 grid grid-cols-[50%_50%] items-center'>
                      <div className='font-bold text-blue tracking-tight uppercase'>{user.name}</div>
                      <div className='font-bold text-neutral-400 truncate'>{user.email}</div>
                    </div>
                  ))
                ) : (
                  <div className='p-20 text-center text-neutral-300 font-bold uppercase'>No matching records found</div>
                )}
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customers;