import React, { useState, useContext, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShopContext } from '../context/Shopcontext';
import { useToast } from '../context/ToastContext';
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi"
];

const Checkout = () => {
  const { products, cartItems, getCartAmount, setCartItems, backendUrl, token } = useContext(ShopContext);
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [isAccepted, setIsAccepted] = useState(true);
  const [loading, setLoading] = useState(false); // Added for Razorpay process

  const cartData = Object.keys(cartItems).filter(id => cartItems[id] > 0);

  const [formData, setFormData] = useState({
    email: '', phone: '',
    firstName: '', lastName: '', companyName: '', gstin: '', streetAddress: '', city: '', state: 'Gujarat', zipCode: '',
    b_firstName: '', b_lastName: '', b_streetAddress: '', b_city: '', b_state: 'Gujarat', b_zipCode: ''
  });

  const [isSameAddress, setIsSameAddress] = useState(true);
  const [showLogistics, setShowLogistics] = useState(false);
  const [selectedLogistics, setSelectedLogistics] = useState('');
  const logisticsOptions = ["V-TRANS", "LALJI MULJI TRANSPORT" , "VRL LOGISTICS"];

  // --- SYNC BILLING LOGIC ---
  useEffect(() => {
    if (isSameAddress) {
      setFormData(prev => ({
        ...prev,
        b_firstName: prev.firstName, b_lastName: prev.lastName, b_streetAddress: prev.streetAddress,
        b_city: prev.city, b_state: prev.state, b_zipCode: prev.zipCode,
      }));
    }
  }, [isSameAddress, formData.firstName, formData.lastName, formData.streetAddress, formData.city, formData.state, formData.zipCode]);

  // --- SHIPPING & TAX LOGIC ---
  const { subtotal, cgst, sgst, igst, totalPayable, shippingFee, isGujarat } = useMemo(() => {
    const sub = getCartAmount();
    const isGuj = formData.state === "Gujarat";
    let totalWeight = 0;
    let onlyPrinterParts = true;

    cartData.forEach(id => {
      const item = products.find(p => p._id === id);
      if (item) {
        totalWeight += (item.weight || 0.5) * cartItems[id];
        if (item.category?.toLowerCase() !== 'printer_part') onlyPrinterParts = false;
      }
    });

    const chargedWeight = Math.ceil(totalWeight);
    let sFee = 0;

    if (selectedLogistics) {
      sFee = 0;
    } else if (onlyPrinterParts) {
      sFee = 0;
    } else {
      if (isGuj) {
        sFee = chargedWeight > 2 ? (chargedWeight - 2) * 25 : 0;
      } else {
        sFee = chargedWeight * 60;
      }
    }

    const taxableAmount = sub + sFee;
    const cgstAmt = isGuj ? (taxableAmount * 0.09) : 0;
    const sgstAmt = isGuj ? (taxableAmount * 0.09) : 0;
    const igstAmt = !isGuj ? (taxableAmount * 0.18) : 0;

    return {
      subtotal: sub, cgst: cgstAmt, sgst: sgstAmt, igst: igstAmt,
      shippingFee: sFee, isGujarat: isGuj,
      totalPayable: Math.round(taxableAmount + cgstAmt + sgstAmt + igstAmt)
    };
  }, [formData.state, cartItems, products, selectedLogistics]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // --- RAZORPAY MODAL HANDLER ---
  const initPayment = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Get Barcode Solutions',
      description: 'Order Payment',
      order_id: order.id,
      handler: async (response) => {
        try {
          const { data } = await axios.post(backendUrl + '/api/order/verifyRazorpay', response, { headers: { token } });
          if (data.success) {
            showToast("Payment Successful!", "success");
            setCartItems({});
            localStorage.removeItem('cartItems');
            navigate('/orders');
          }
        } catch (error) {
          showToast("Payment Verification Failed", "error");
        }
      },
      theme: { color: "#2872A1" }
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  // --- UPDATED PLACE ORDER LOGIC ---
  const handlePlaceOrder = async () => {
    if (!formData.email || !formData.phone || !formData.firstName || !formData.streetAddress || !formData.zipCode) {
        return showToast("Please fill in all required fields", "error");
    }

    try {
        setLoading(true);
        let orderItems = [];
        for (const itemId in cartItems) {
            if (cartItems[itemId] > 0) {
                const itemInfo = products.find((product) => product._id === itemId);
                if (itemInfo) {
                    orderItems.push({ ...itemInfo, quantity: cartItems[itemId] });
                }
            }
        }

        const response = await axios.post(
            backendUrl + '/api/order/place',
            {
                formData,
                items: orderItems,
                amount: totalPayable,
                paymentMethod: 'Razorpay', // Fixed for Gateway integration
                taxDetails: { 
                    cgst, sgst, igst, 
                    shippingFee: selectedLogistics ? "TO-PAY" : shippingFee 
                },
                logisticsPartner: selectedLogistics || 'Standard Delivery'
            },
            { headers: { token } }
        );

        if (response.data.success) {
            initPayment(response.data.order);
        } else {
            showToast(response.data.message, "error");
        }

    } catch (error) {
        console.error("Order Error:", error);
        showToast("Database connection failed", "error");
    } finally {
        setLoading(false);
    }
  };

  if (cartData.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white px-4 font-gilroy text-center">
        <h1 className="text-8xl md:text-9xl font-black text-neutral-100 uppercase italic tracking-tighter">Empty</h1>
        <NavLink to="/all-products">
          <button className="mt-10 px-12 py-5 bg-neutral-900 text-white rounded-xl font-black uppercase tracking-widest text-[10px] cursor-pointer">Start Shopping —</button>
        </NavLink>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-28 pb-24 px-4 md:px-10 font-gilroy text-neutral-900">
      <div className="max-w-[1350px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16">

        {/* --- LEFT SIDE: FORM --- */}
        <div className="lg:col-span-7 space-y-16">
          <header className="border-l-8 border-neutral-900 pl-6">
            <h1 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter text-neutral-900">Checkout</h1>
            <p className="text-blue font-black uppercase tracking-[0.3em] text-[10px] mt-2">Get Barcode Solutions • Secure Gateway</p>
          </header>

          <section className="space-y-6">
            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-neutral-600 border-b pb-2">01. Identity</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="email" value={formData.email} onChange={handleInputChange} type="email" placeholder="Email Address *" className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none focus:border-neutral-900 font-bold text-neutral-900" />
              <input name="phone" value={formData.phone} onChange={handleInputChange} type="tel" placeholder="Mobile Number *" className="w-full p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none focus:border-neutral-900 font-bold text-neutral-900" />
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-neutral-600 border-b pb-2">02. Shipping Logistics</h2>
            <div className="grid grid-cols-2 gap-4">
              <input name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="First Name *" className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none focus:border-neutral-900 font-bold text-neutral-900" />
              <input name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Last Name *" className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none focus:border-neutral-900 font-bold text-neutral-900" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="companyName" value={formData.companyName} onChange={handleInputChange} placeholder="Company (Optional)" className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none font-bold text-neutral-900" />
              <input name="gstin" value={formData.gstin} onChange={handleInputChange} placeholder="GSTIN (Optional)" className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none font-bold text-neutral-900" />
            </div>
            <input name="streetAddress" value={formData.streetAddress} onChange={handleInputChange} placeholder="Street Address / Area *" className="w-full p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none focus:border-neutral-900 font-bold text-neutral-900" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input name="city" value={formData.city} onChange={handleInputChange} placeholder="City *" className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none font-bold text-neutral-900" />
              <select name="state" value={formData.state} onChange={handleInputChange} className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none font-black text-neutral-900">
                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <input name="zipCode" value={formData.zipCode} onChange={handleInputChange} placeholder="Pincode *" className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none font-bold text-neutral-900" />
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center justify-between border-b pb-2">
              <h2 className="text-xs font-black uppercase tracking-[0.4em] text-neutral-600">03. Billing Details</h2>
              <div onClick={() => setIsSameAddress(!isSameAddress)} className="flex items-center gap-2 cursor-pointer">
                <div className={`w-5 h-5 border-2 flex items-center justify-center rounded-sm ${isSameAddress ? 'bg-neutral-900 border-neutral-900' : 'border-neutral-200'}`}>{isSameAddress && <span className="text-white text-xs">✓</span>}</div>
                <span className="text-[11px] font-black uppercase text-neutral-900 tracking-widest">Mirror Shipping</span>
              </div>
            </div>
            <div className={`space-y-4 ${isSameAddress ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
              <div className="grid grid-cols-2 gap-4">
                <input name="b_firstName" value={formData.b_firstName} onChange={handleInputChange} disabled={isSameAddress} placeholder="First Name" className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none font-bold text-neutral-900" />
                <input name="b_lastName" value={formData.b_lastName} onChange={handleInputChange} disabled={isSameAddress} placeholder="Last Name" className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none font-bold text-neutral-900" />
              </div>
              <input name="b_streetAddress" value={formData.b_streetAddress} onChange={handleInputChange} disabled={isSameAddress} placeholder="Billing Street Address" className="w-full p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none font-bold text-neutral-900" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input name="b_city" value={formData.b_city} onChange={handleInputChange} disabled={isSameAddress} placeholder="City" className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none font-bold text-neutral-900" />
                <select name="b_state" value={formData.b_state} onChange={handleInputChange} disabled={isSameAddress} className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none font-black text-neutral-900">
                  {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <input name="b_zipCode" value={formData.b_zipCode} onChange={handleInputChange} disabled={isSameAddress} placeholder="Pincode" className="p-4 bg-neutral-50 border-2 border-neutral-100 rounded-md outline-none font-bold text-neutral-900" />
              </div>
            </div>
          </section>
        </div>

        {/* --- RIGHT SIDE: SUMMARY SIDEBAR --- */}
        <div className="lg:col-span-5">
          <div className="sticky top-32 bg-white border-[3px] border-neutral-900 rounded-[2rem] p-6 sm:p-10 shadow-[20px_20px_0px_#f5f5f5]">
            <h2 className="text-2xl font-black uppercase italic tracking-tighter text-neutral-900 mb-8 flex items-center gap-3">
              Summary <span className="h-2 w-2 rounded-full bg-blue animate-pulse" />
            </h2>

            <div className="space-y-6 mb-10 max-h-72 overflow-y-auto pr-3 scrollbar-hide">
              {cartData.map((itemId) => {
                const item = products.find(p => p._id === itemId);
                if (!item) return null;
                return (
                  <div key={itemId} className="flex items-center gap-5 group">
                    <div className="w-16 h-16 bg-neutral-50 border border-neutral-100 rounded-xl overflow-hidden p-2 flex-shrink-0 group-hover:bg-white transition-colors">
                      <img src={`${backendUrl}/uploads/${item.images?.[0]}`} className="w-full h-full object-contain" alt="" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[11px] font-black uppercase italic tracking-tight text-neutral-900 truncate leading-none">{item.name}</h4>
                      <p className="text-[10px] font-bold text-neutral-400 mt-1 uppercase tracking-widest">Quantity: {cartItems[itemId]}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black italic text-neutral-900">₹{(item.price * cartItems[itemId]).toLocaleString()}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-4 pt-8 border-t-2 border-neutral-100">
              <div className="flex justify-between items-center text-[12px] sm:text-[14px] font-black uppercase tracking-widest text-blue">
                <span>Items Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-[12px] sm:text-[14px] font-bold uppercase tracking-widest text-neutral-900">
                  <span>Shipping & Handling</span>
                  <span className="font-black">
                    {selectedLogistics ? 'TO-PAY' : (shippingFee === 0 ? 'FREE' : `₹${shippingFee.toLocaleString()}`)}
                  </span>
                </div>
                <div className="flex flex-col items-start">
                  <span onClick={() => setShowLogistics(!showLogistics)} className="text-[10px] font-black text-blue cursor-pointer underline underline-offset-4 decoration-2 hover:text-neutral-900 transition-colors uppercase tracking-widest">
                    {selectedLogistics ? `Partner: ${selectedLogistics} (Change)` : 'Select To-Pay Logistics'}
                  </span>
                  <AnimatePresence>
                    {showLogistics && (
                      <motion.select initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                        value={selectedLogistics}
                        onChange={(e) => { setSelectedLogistics(e.target.value); setShowLogistics(false); }}
                        className="mt-2 w-full p-2 bg-neutral-50 border border-neutral-200 rounded-md text-[10px] font-black uppercase tracking-widest outline-none"
                      >
                        <option value="">Standard Delivery</option>
                        {logisticsOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      </motion.select>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {isGujarat ? (
                <>
                  <div className="flex justify-between items-center text-[12px] sm:text-[14px] font-bold uppercase tracking-widest text-neutral-400">
                    <span>Central GST (9%)</span>
                    <span className="text-neutral-900">₹{cgst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-[12px] sm:text-[14px] font-bold uppercase tracking-widest text-neutral-400">
                    <span>State GST (9%)</span>
                    <span className="text-neutral-900">₹{sgst.toFixed(2)}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between items-center text-[12px] sm:text-[14px] font-bold uppercase tracking-widest text-neutral-400">
                  <span>Integrated GST (18%)</span>
                  <span className="text-neutral-900">₹{igst.toFixed(2)}</span>
                </div>
              )}

              <div className="pt-10 mt-6 border-t-4 border-neutral-900">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.6em] text-neutral-700">Total All-Inclusive</span>
                  <h2 className="text-5xl sm:text-6xl font-black tracking-wide text-neutral-900">₹{totalPayable.toLocaleString()}</h2>
                </div>
              </div>

              <div className="mt-10 p-5 bg-neutral-50 rounded-2xl flex flex-col gap-5 border border-neutral-100">

                <div className="flex items-start gap-3 px-1">
                  <div className="relative flex items-center h-5">
                    <input
                      id="privacy"
                      type="checkbox"
                      checked={isAccepted}
                      onChange={(e) => setIsAccepted(e.target.checked)}
                      className="w-5 h-5 rounded border-2 border-neutral-200 text-blue focus:ring-0 transition-all cursor-pointer accent-neutral-900"
                    />
                  </div>
                  <label htmlFor="privacy" className="text-[10px] font-bold text-neutral-500 leading-tight uppercase tracking-widest cursor-pointer select-none">
                    I accept the <a href='/privacy' className="text-neutral-900 underline underline-offset-2">Privacy Policy</a> &
                    <a href='/privacy' className="text-neutral-900 underline underline-offset-2 ml-1">Terms of Service</a>
                  </label>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-neutral-100">
                  <span className="text-[8px] font-black uppercase text-neutral-400 tracking-widest">Verified Payment via</span>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg" className="h-4 grayscale opacity-50" alt="Razorpay" />
                </div>

                <button
                  disabled={!isAccepted || loading}
                  onClick={handlePlaceOrder}
                  className={`w-full py-6 rounded-xl font-black uppercase tracking-[0.3em] text-[11px] transition-all shadow-xl active:scale-95 cursor-pointer 
      ${(isAccepted && !loading)
                      ? 'bg-neutral-900 text-white hover:bg-blue shadow-blue-200'
                      : 'bg-neutral-200 text-neutral-400 cursor-not-allowed shadow-none'
                    }`}
                >
                  {loading ? "Initializing Gateway..." : isAccepted ? "Complete Purchase —" : "Accept Terms to Continue"}
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;