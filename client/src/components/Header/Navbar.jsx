import React, { useState, useContext } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NavLink, useNavigate } from 'react-router-dom'
import main_logo from '/assets/images/main_logo.jpg'
import bags from '/assets/svg/bags.svg'
import account from '/assets/svg/account.svg'
import bar from '/assets/svg/bar.svg'
import close from '/assets/svg/close.svg'
import down from '/assets/svg/down.svg'
import store from '/assets/svg/store.svg'
import dustbin from '/assets/svg/dustbin.svg'
import whatsapp from '/assets/svg/whatsapp.svg'
import { ShopContext } from '../../context/Shopcontext'

const Navbar = () => {

  const [menuslider, setMenuslider] = useState(false)
  const [menuslider2, setMenuslider2] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cartMenu, setCartMenu] = useState(false);

  // --- INTEGRATED CONTEXT & NAVIGATE LOGIC ---
  const {
    products,
    cartItems,
    backendUrl,
    getCartCount,
    deleteFromCart,
    getCartAmount,
    token,
    logout
  } = useContext(ShopContext);

  const navigate = useNavigate();
const handleLogout = () => {
    logout();      // 1. Clear data via context
    navigate('/login'); // 2. Force move to home immediately
};
  return (
    <div className='select-none relative font-gilroy'>

      {/* Desktop Header */}
      <div
        className='md:flex select-none hidden lg:px-13 z-30 w-full bg-white fixed top-0 border-b border-neutral-200 shadow-sm sm:px-5 px-2 lg:py-1 sm:py-1 py-0.5  justify-between items-center'>

        <NavLink to={'/'} >
          <div className='w-auto h-auto items-center'>
            <img
              onClick={() => setMenuslider(false)}
              className='h-15 cursor-pointer' src={main_logo} alt="Logo" />
          </div>
        </NavLink>

        <div className='w-auto px-10 flex gap-10 text-lg items-center '>
          <NavLink to={'/'} >
            <h1
              onClick={() => setMenuslider(false)}
              className='cursor-pointer'>Home</h1>
          </NavLink>
          <h1
            onClick={() => setMenuslider((prev => !prev))}
            className='cursor-pointer'
          >Shop</h1>

          {/* Shop Slider */}
          <AnimatePresence>
            {menuslider && (
              <>
                {/* Backdrop */}
                <motion.div
                  className="fixed inset-0 -z-10"
                  onClick={() => setMenuslider(false)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />

                {/* Menu */}
                <motion.div
                  onClick={(e) => e.stopPropagation()}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="fixed bg-neutral-200 p-2 rounded-sm lg:top-20 top-17 z-40 h-auto lg:w-65 w-50"
                >
                  <div className="bg-white rounded-sm flex flex-col gap-2 p-1">
                    <NavLink to="/product/label" onClick={() => setMenuslider(false)}>
                      <h1 className="p-2 hover:bg-neutral-100 rounded-sm cursor-pointer">Label</h1>
                    </NavLink>
                    <NavLink to="/product/ribbon" onClick={() => setMenuslider(false)}>
                      <h1 className="p-2 hover:bg-neutral-100 rounded-sm cursor-pointer">Ribbon</h1>
                    </NavLink>
                    <NavLink to="/product/printer" onClick={() => setMenuslider(false)}>
                      <h1 className="p-2 hover:bg-neutral-100 rounded-sm cursor-pointer">Printer</h1>
                    </NavLink>
                    <NavLink to="/product/printer-part" onClick={() => setMenuslider(false)}>
                      <h1 className="p-2 hover:bg-neutral-100 rounded-sm cursor-pointer">Printer Part</h1>
                    </NavLink>
                    <NavLink to="/product/custom" onClick={() => setMenuslider(false)}>
                      <h1 className="p-2 hover:bg-neutral-100 rounded-sm cursor-pointer">Custom label</h1>
                    </NavLink>
                    <NavLink to="/all-products" onClick={() => setMenuslider(false)}>
                      <h1 className="p-2 hover:bg-neutral-100 rounded-sm cursor-pointer">All Products</h1>
                    </NavLink>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <NavLink to={'/about-us'}>
            <h1 onClick={() => setMenuslider(false)} className='cursor-pointer'>About us</h1>
          </NavLink>
          <NavLink to={'/contact'}>
            <h1 onClick={() => setMenuslider(false)} className='cursor-pointer'>Contact</h1>
          </NavLink>
        </div>

        <div className='w-auto flex gap-6 items-center'>
          {/* Cart Toggle */}
          <div
            onClick={() => { setCartMenu(true); setMenuslider(false) }}
            className='relative cursor-pointer'>
            <img className='lg:h-8 h-7' src={bags} alt="Cart" />
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              key={getCartCount()}
              className='rounded-full bg-amber-300 w-4 h-4 text-center text-[10px] absolute top-0 right-0 font-bold flex items-center justify-center'>
              {getCartCount()}
            </motion.h1>
          </div>

          {/* User Account Toggle */}
          <div className='group relative flex items-center'>
            <img
              onClick={() => !token && navigate('/login')}
              className='lg:h-5 h-4 cursor-pointer hover:opacity-60 transition-opacity'
              src={account} alt="Account"
            />

            {/* Dropdown Menu - Only shows if token exists */}
            {token && (
              <div className='invisible group-hover:visible absolute top-full right-0 pt-4 w-40 z-50 transition-all'>
                <div className='bg-white border border-neutral-100 shadow-2xl rounded-2xl p-4 flex flex-col gap-3'>
                  <p onClick={() => navigate('/orders')} className='text-[10px] font-black uppercase tracking-widest cursor-pointer hover:text-blue transition-colors'>My Orders</p>
                  <hr className='border-neutral-50' />
                  <p
                    onClick={handleLogout}
                    className='text-[10px] font-black uppercase tracking-widest cursor-pointer text-red-500 hover:text-red-700 transition-colors'
                  >
                    Logout
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Header TOP */}
      <div className='md:hidden fixed min-w-full top-0 z-30 bg-white flex justify-between items-center py-2 px-3 border-b border-neutral-100'>
        <NavLink to={'/'}>
          <div><img className='h-17 cursor-pointer' src={main_logo} alt="Logo" /></div>
        </NavLink>
        <div onClick={() => setMobileMenu(true)} className='flex gap-2 cursor-pointer'>
          <img className='h-7' src={bar} alt="Menu" />
        </div>
      </div>

      {/* Mobile Menu Slider */}
      <AnimatePresence>
        {mobileMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileMenu(false)}
            />
            <motion.div
              initial={{ x: "100%", opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-50 h-full sm:w-85 w-72 bg-white shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-neutral-100">
                <h2 className="text-2xl font-black text-neutral-800 tracking-tighter uppercase italic leading-none">Menu</h2>
                <img className='h-6 opacity-30 hover:opacity-100 cursor-pointer transition-opacity' src={close} onClick={() => setMobileMenu(false)} />
              </div>

              <nav className="flex flex-col gap-4 p-6 overflow-y-auto scrollbar-hide">
                <div className='bg-neutral-50 hover:bg-neutral-100 transition-colors rounded-xl border border-neutral-100'>
                  <NavLink to="/" onClick={() => setMobileMenu(false)} className="block p-4">
                    <h1 className="text-xs font-black uppercase tracking-[0.3em] text-neutral-700">Home</h1>
                  </NavLink>
                </div>

                <div className="flex flex-col gap-2">
                  <div
                    onClick={() => setMenuslider2((prev => !prev))}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border transition-all duration-300 ${menuslider2 ? "bg-neutral-900 border-neutral-900 shadow-xl" : "bg-neutral-50 border-neutral-100"}`}
                  >
                    <h1 className={`p-4 text-xs font-black uppercase tracking-[0.3em] ${menuslider2 ? "text-white" : "text-neutral-700"}`}>Shop</h1>
                    <div className={`flex h-12 w-12 justify-center items-center transition-all duration-500 ${menuslider2 ? "rotate-180" : "rotate-0"}`}>
                      <img className={`h-5 ${menuslider2 ? "invert" : "opacity-30"}`} src={down} alt="" />
                    </div>
                  </div>

                  <AnimatePresence>
                    {menuslider2 && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="bg-neutral-50 rounded-2xl border border-neutral-100 overflow-hidden"
                      >
                        <div className="flex flex-col p-2 gap-2">
                          <NavLink to={'/product/label'} onClick={() => setMobileMenu(false)}>
                            <h1 className="p-3 text-[10px] font-bold uppercase tracking-widest text-neutral-500 bg-white border border-neutral-100 rounded-lg text-center">Label</h1>
                          </NavLink>
                          <NavLink to={'/product/ribbon'} onClick={() => setMobileMenu(false)}>
                            <h1 className="p-3 text-[10px] font-bold uppercase tracking-widest text-neutral-500 bg-white border border-neutral-100 rounded-lg text-center">Ribbon</h1>
                          </NavLink>
                          <NavLink to={'/product/printer'} onClick={() => setMobileMenu(false)}>
                            <h1 className="p-3 text-[10px] font-bold uppercase tracking-widest text-neutral-500 bg-white border border-neutral-100 rounded-lg text-center">Printer</h1>
                          </NavLink>
                          <NavLink to={'/product/printer-part'} onClick={() => setMobileMenu(false)}>
                            <h1 className="p-3 text-[10px] font-bold uppercase tracking-widest text-neutral-500 bg-white border border-neutral-100 rounded-lg text-center">Printer Part</h1>
                          </NavLink>
                          <NavLink to={'/product/custom'} onClick={() => setMobileMenu(false)}>
                            <h1 className="p-3 text-[10px] font-bold uppercase tracking-widest text-neutral-500 bg-white border border-neutral-100 rounded-lg text-center">Custom Label</h1>
                          </NavLink>
                          <NavLink to={'/all-products'} onClick={() => setMobileMenu(false)}>
                            <h1 className="p-3 text-[10px] font-bold uppercase tracking-widest text-neutral-500 bg-white border border-neutral-100 rounded-lg text-center">All Product</h1>
                          </NavLink>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className='bg-neutral-50 hover:bg-neutral-100 transition-colors rounded-xl border border-neutral-100'>
                  <NavLink to="/about-us" onClick={() => setMobileMenu(false)} className="block p-4">
                    <h1 className="text-xs font-black uppercase tracking-[0.3em] text-neutral-700">About Us</h1>
                  </NavLink>
                </div>

                <div className='bg-neutral-50 hover:bg-neutral-100 transition-colors rounded-xl border border-neutral-100'>
                  <NavLink to="/contact" onClick={() => setMobileMenu(false)} className="block p-4">
                    <h1 className="text-xs font-black uppercase tracking-[0.3em] text-neutral-700">Contact</h1>
                  </NavLink>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Header BOTTOM */}
      <div className='md:hidden px-4 py-2 z-30 flex justify-between bg-white/80 backdrop-blur-lg fixed bottom-0 w-full border-t border-neutral-100 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]'>
        <NavLink
          to="/all-products"
          className={({ isActive }) => `w-1/3 flex flex-col justify-center items-center gap-1 transition-all duration-300 ${isActive ? 'text-blue scale-105' : 'text-neutral-400 grayscale'}`}
        >
          <img className='h-8 w-8 object-contain' src={store} alt="Shop" />
          <span className='text-[9px] font-black uppercase tracking-[0.2em]'>Shop</span>
        </NavLink>

        <div onClick={() => setCartMenu(true)} className='w-1/3 flex flex-col justify-center items-center gap-1 cursor-pointer text-neutral-400 transition-all'>
          <div className="relative">
            <img className='h-8 w-8 object-contain' src={bags} alt="Cart" />
            {getCartCount() > 0 && <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue rounded-full border-2 border-white" />}
          </div>
          <span className='text-[9px] font-black uppercase tracking-[0.2em]'>Cart</span>
        </div>

        {/* Dynamic Route: Checks if Token exists */}
        <NavLink
          to={token ? "/orders" : "/login"}
          className={({ isActive }) => `w-1/3 flex flex-col justify-center items-center gap-1 transition-all duration-300 ${isActive ? 'text-blue scale-105' : 'text-neutral-400 grayscale'}`}
        >
          <img className='h-7 w-7 object-contain' src={account} alt="Account" />
          <span className='text-[9px] font-black uppercase tracking-[0.2em]'>{token ? "Orders" : "Login"}</span>
        </NavLink>
      </div>

      {/* Cart Slider */}
      <AnimatePresence>
        {cartMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs"
              onClick={() => setCartMenu(false)}
            />

            <motion.div
              initial={{ x: "100%", opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 z-50 h-full sm:w-96 w-72 bg-white shadow-xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-black text-neutral-800 tracking-tighter uppercase italic leading-none">Your Bag</h2>
                <img className='h-6 opacity-30 hover:opacity-100 cursor-pointer transition-opacity' src={close} onClick={() => setCartMenu(false)} />
              </div>

              {/* Dynamic Items List */}
              <div className='flex-1 flex flex-col gap-3 p-4 overflow-y-auto scrollbar-hide bg-white'>
                {Object.keys(cartItems).length > 0 ? Object.keys(cartItems).map((itemId, index) => {
                  const itemInfo = products.find((p) => p._id === itemId);
                  if (!itemInfo || cartItems[itemId] === 0) return null;

                  return (
                    <div key={index} className="w-full flex gap-4 p-3 rounded-2xl bg-neutral-50 border border-neutral-100 group">
                      <img
                        className="h-20 w-20 flex-shrink-0 rounded-xl object-cover bg-white p-1"
                        src={itemInfo.images?.[0] ? `${backendUrl}/uploads/${itemInfo.images[0]}` : ""}
                        alt={itemInfo.name}
                      />
                      <div className="flex-1 flex flex-col justify-center gap-1 overflow-hidden">
                        <h1 className="text-[11px] font-black uppercase italic leading-tight truncate">{itemInfo.name}</h1>
                        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Qty: {cartItems[itemId]}</p>
                        <h1 className='text-xs font-black text-neutral-900 mt-1'>
                          ₹{(itemInfo.price * cartItems[itemId]).toLocaleString("en-IN")}
                        </h1>
                      </div>
                      <div className="flex items-center justify-center">
                        <img
                          onClick={() => deleteFromCart(itemId)}
                          className="h-6 cursor-pointer opacity-20 group-hover:opacity-100 transition-opacity"
                          src={dustbin} alt="Remove"
                        />
                      </div>
                    </div>
                  );
                }) : (
                  <div className='flex flex-col items-center justify-center h-full opacity-20 grayscale'>
                    <img src={bags} className='w-20' alt="" />
                    <p className='text-[10px] font-black uppercase tracking-[0.3em] mt-4'>Bag is Empty</p>
                  </div>
                )}
              </div>

              {/* Subtotal & Action Buttons */}
              <div className='bg-neutral-50 border-t border-neutral-100 p-6 space-y-6'>
                <div className='flex justify-between items-center px-1'>
                  <span className='text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400'>Subtotal</span>
                  <h1 className='text-2xl font-black'>₹{getCartAmount().toLocaleString("en-IN")}</h1>
                </div>
                <div className='grid grid-cols-2 gap-3'>
                  <button onClick={() => { setCartMenu(false); navigate('/cart') }} className='py-4 border-2 border-neutral-900 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-neutral-900 hover:text-white transition-all cursor-pointer'>View Bag</button>
                  <button onClick={() => { setCartMenu(false); navigate('/checkout') }} className='py-4 bg-neutral-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-xl shadow-neutral-200 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer'>Checkout</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop WhatsApp Icon */}
      <div className="fixed bottom-2 z-20 right-5 hidden md:flex flex-col items-center gap-2">
        <a href="https://wa.me/919978969978?text=Hi, I’m interested in one of your products. Could you please share more details?" target="_blank" rel="noopener noreferrer">
          <img className="md:h-13 h-10 cursor-pointer" src={whatsapp} alt="WhatsApp" />
        </a>
        <motion.div className="px-3 py-1 text-xs font-medium text-white bg-green-600 rounded-full" animate={{ scale: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" }}>
          Chat with us
        </motion.div>
      </div>

      {/* Mobile WhatsApp Icon */}
      <div className="fixed z-20 md:hidden bottom-20 right-5">
        <a href="https://wa.me/919978969978?text=Hi, I’m interested in one of your products. Could you please share more details?" target="_blank" rel="noopener noreferrer">
          <img className="md:h-13 h-10 cursor-pointer" src={whatsapp} alt="WhatsApp" />
        </a>
      </div>

    </div>
  )
}

export default Navbar