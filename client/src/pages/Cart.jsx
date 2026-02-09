import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShopContext } from '../context/Shopcontext';
import { useNavigate, NavLink } from 'react-router-dom';
import dustbin from '/assets/svg/dustbin.svg';

const Cart = () => {
  const { products, cartItems, addToCart, removeFromCart, deleteFromCart, getCartAmount, backendUrl } = useContext(ShopContext);
  const navigate = useNavigate();

  const cartData = Object.keys(cartItems).filter(id => cartItems[id] > 0);

  // --- PRICING LOGIC ---
  const subtotal = getCartAmount();
  const gstAmount = subtotal * 0.18; 
  const totalWithGst = Math.round(subtotal + gstAmount); 

  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  if (cartData.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 font-gilroy">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-6xl md:text-8xl font-black text-neutral-900 uppercase italic tracking-tighter">Your Bag <br /> <span className="text-neutral-400">is Empty.</span></h1>
          <NavLink to="/all-products">
            <button className="mt-8 px-10 py-4 bg-neutral-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-blue transition-all shadow-xl active:scale-95 cursor-pointer">
              Back to Shop —
            </button>
          </NavLink>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-24 pb-24 px-3 md:px-10 font-gilroy">
      <motion.div variants={containerVars} initial="hidden" animate="visible" className="max-w-[1300px] mx-auto">

        {/* --- HEADER --- */}
        <motion.div variants={itemVars} className="mb-8 md:mb-12 px-2">
          <p className="text-blue font-black uppercase tracking-[0.4em] text-[9px] md:text-[10px] mb-1">Items in Bag</p>
          <h1 className="text-4xl md:text-7xl font-black text-neutral-900 uppercase tracking-tighter italic leading-none">
            REVIEW <span className="text-neutral-400 text-outline">ORDER.</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* --- LEFT: ITEM LIST (FLEX ROW OPTIMIZED) --- */}
          <div className="lg:col-span-8 space-y-3">
            <AnimatePresence mode='popLayout'>
              {cartData.map((itemId) => {
                const product = products.find(p => p._id === itemId);
                if (!product) return null;

                return (
                  <motion.div
                    layout
                    key={itemId}
                    variants={itemVars}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="flex flex-row items-center gap-3 sm:gap-6 p-3 sm:p-6 bg-neutral-50/50 rounded-[1.5rem] sm:rounded-[2rem] border border-neutral-100 hover:bg-white hover:shadow-[0_15px_30px_rgba(0,0,0,0.02)] transition-all duration-500"
                  >
                    {/* Image Container - Smaller on Mobile */}
                    <div className="w-20 h-20 sm:w-32 sm:h-32 bg-white rounded-xl sm:rounded-2xl overflow-hidden p-2 sm:p-4 flex-shrink-0 border border-neutral-100">
                      <img src={`${backendUrl}/uploads/${product.images?.[0]}`} className="w-full h-full object-contain" alt={product.name} />
                    </div>

                    {/* Content Section - Flex Grow */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs sm:text-lg font-black text-neutral-900 uppercase italic tracking-tight truncate leading-tight">{product.name}</h3>
                      <p className="text-[8px] sm:text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-0.5 sm:mt-1">{product.category}</p>
                      <p className="text-sm sm:text-xl font-black text-neutral-900 mt-1 sm:mt-2 tracking-tighter italic">₹{product.price.toLocaleString()}</p>
                    </div>

                    {/* Actions Section - Vertical on Mobile Row */}
                    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
                      <div className="flex items-center bg-white border border-neutral-200 rounded-lg sm:rounded-xl p-0.5 sm:p-1 shadow-sm">
                        <button onClick={() => removeFromCart(itemId)} className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center font-bold text-neutral-400 cursor-pointer"> — </button>
                        <span className="w-6 sm:w-10 text-center font-black text-neutral-900 text-[10px] sm:text-base">{cartItems[itemId]}</span>
                        <button onClick={() => addToCart(itemId)} className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center font-bold text-blue cursor-pointer"> + </button>
                      </div>
                      
                      <button onClick={() => deleteFromCart(itemId)} className="w-8 h-8 sm:w-10 sm:h-10 bg-neutral-100 hover:bg-red-50 flex items-center justify-center rounded-lg sm:rounded-xl transition-colors cursor-pointer group">
                        <img src={dustbin} className="h-3.5 sm:h-4 opacity-40 group-hover:opacity-100" alt="Remove" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* --- RIGHT: SUMMARY SIDEBAR --- */}
          <motion.div variants={itemVars} className="lg:col-span-4 lg:sticky lg:top-32 mt-4 lg:mt-0">
            <div className="bg-neutral-50 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 border border-neutral-100 shadow-sm">
              <h2 className="text-lg sm:text-xl font-black uppercase italic tracking-widest text-neutral-900 mb-6 sm:mb-8 border-b border-neutral-200 pb-4 sm:pb-6">Order Details</h2>

              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-neutral-400">Products Subtotal</span>
                  <span className="text-sm sm:text-lg font-black text-neutral-900">₹{subtotal.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center px-1">
                  <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-neutral-400">Govt. Tax (GST 18%)</span>
                  <span className="text-sm sm:text-lg font-black text-neutral-900">+ ₹{gstAmount.toFixed(2)}</span>
                </div>

                <div className="py-5 sm:py-6 border-t border-neutral-200 mt-4 sm:mt-6">
                  <div className="flex flex-col gap-1 mb-6 sm:mb-8">
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-neutral-900">Total Payable</span>
                        <span className="text-[7px] sm:text-[8px] font-bold text-neutral-400 uppercase tracking-widest bg-neutral-200/50 px-2 py-0.5 rounded-full">Rounded</span>
                    </div>
                    <span className="text-3xl sm:text-5xl font-black tracking-wide text-blue">₹{totalWithGst.toLocaleString()}</span>
                  </div>

                  <button
                    onClick={() => navigate('/checkout')}
                    className="w-full py-4 sm:py-5 bg-neutral-900 text-white rounded-xl sm:rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:bg-blue transition-all shadow-xl active:scale-[0.98] cursor-pointer"
                  >
                    Proceed to Payment —
                  </button>
                </div>

                <p className="text-[8px] text-center text-neutral-500 font-medium uppercase tracking-[0.15em] leading-relaxed italic">
                  Address-based shipping charges <br className="hidden sm:block" /> will be applied at next step.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
};

export default Cart;