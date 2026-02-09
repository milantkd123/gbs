import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MoreVertical, Eye, FileText, Download, X, Search, ShoppingBag, Truck, User, MapPin, Package
} from 'lucide-react';
import html2pdf from 'html2pdf.js';

// Context & Tools
import { useToast } from '../context/ToastContext.jsx';
import { ShopContext } from '../context/Shopcontext.jsx';

// Assets
import search_icon from '/assets/svg/search_icon.svg';
import main_logo from '/assets/images/main_logo.jpg';

const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const { showToast } = useToast();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewOrder, setViewOrder] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [trackingId, setTrackingId] = useState('');
  const [orderStatus, setOrderStatus] = useState('');
  const [updating, setUpdating] = useState(false); // Naya loading state
  const [courierPartner, setCourierPartner] = useState(''); // Naya state

  // --- 1. NUMBER TO WORDS ---
  const numberToWords = (num) => {
    const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const formatIndian = (n) => {
      if (n === 0) return 'Zero';
      let str = n.toString().padStart(9, '0');
      let crores = Number(str.substring(0, 2));
      let lakhs = Number(str.substring(2, 4));
      let thousands = Number(str.substring(4, 6));
      let hundreds = Number(str.substring(6, 7));
      let tens = Number(str.substring(7, 9));
      let res = '';
      if (crores > 0) res += (crores < 20 ? a[crores] : b[Math.floor(crores / 10)] + ' ' + a[crores % 10]) + 'Crore ';
      if (lakhs > 0) res += (lakhs < 20 ? a[lakhs] : b[Math.floor(lakhs / 10)] + ' ' + a[lakhs % 10]) + 'Lakh ';
      if (thousands > 0) res += (thousands < 20 ? a[thousands] : b[Math.floor(thousands / 10)] + ' ' + a[thousands % 10]) + 'Thousand ';
      if (hundreds > 0) res += a[hundreds] + 'Hundred ';
      if (tens > 0) res += (tens < 20 ? a[tens] : b[Math.floor(tens / 10)] + ' ' + a[tens % 10]);
      return res.trim() + ' Rupees Only';
    };
    return formatIndian(Math.floor(num));
  };

  // --- 2. GENERATE INVOICE ---
  const generateInvoice = (order, mode = 'download') => {
    if (!order) return;
    const ship = order?.address?.shipping || {};
    const tax = order?.taxDetails || {};
    const items = order?.items || [];
    const totalAmt = Number(order.amount) || 0;
    const isToPay = tax?.shippingFee === "TO-PAY";
    const shippingVal = isToPay ? (order.logisticsPartner || "Partner") : `₹ ${Number(tax.shippingFee || 0).toFixed(2)}`;
    const igst = Number(tax.igst) || 0;
    const cgst = Number(tax.cgst) || 0;
    const sgst = Number(tax.sgst) || 0;
    const totalTax = igst + cgst + sgst;
    const taxableAmount = totalAmt - totalTax;
    const customerName = (ship.companyName || `${ship.firstName || ''} ${ship.lastName || ''}`).trim();
    const displayAddress = `${ship.streetAddress || ''}, ${ship.city || ''}, ${ship.state || ''} - ${ship.zipCode || ''}`;

    const invoiceHTML = `
    <div style="font-family: sans-serif; padding: 25px; width: 750px; margin: auto; color: #000;">
      <h1 style="text-align: center; font-size: 20px; font-weight: bold; margin-bottom: 10px;">TAX INVOICE</h1>
      <div style="max-width: 1152px; margin: auto; background-color: #ffffff; border: 1px solid #9ca3af; font-size: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: start; padding: 16px; border-bottom: 1px solid #9ca3af;">
          <div style="text-align: right;"><img style="height: 90px;" src="${main_logo}" alt="logo" /></div>
          <div>
            <h1 style="font-size: 20px; font-weight: bold; margin: 0;"> <span style="color: #2872A1;">GET BARCODE</span> SOLUTIONS</h1>
            <p style="margin: 2px 0;">15, Ground Floor, Sanskruti Avenue, Near Canara Bank, N. H. - 48,</p>
            <p style="margin: 2px 0;">Killapardi, Dist. Valsad, Gujarat - 396125.</p>
            <p style="margin: 2px 0;">Phone no.: +919978969978 Email: getbarcodesolutions@gmail.com</p>
            <p style="margin: 2px 0; font-weight: bold;">GSTIN: 24AHWPT9576F2ZC, State: 24-Gujarat</p>
          </div>
        </div>
        <div style="display: flex; border-bottom: 1px solid #9ca3af;">
          <div style="width: 50%; padding: 16px; border-right: 1px solid #9ca3af; text-align: left;">
            <h3 style="font-weight: bold; margin-bottom: 5px;">Bill To</h3>
            <p style="font-weight: bold; margin: 0; font-size: 15px;">${customerName}</p>
            <p style="margin: 5px 0;">${displayAddress}</p>
            <p style="font-weight: bold; margin: 0;">GSTIN: ${ship.gstin || 'N/A'}</p>
          </div>
          <div style="width: 50%; padding: 16px; text-align: left;">
            <h3 style="font-weight: bold; margin-bottom: 5px;">Invoice Details</h3>
            <p style="margin: 3px 0;">Invoice No.: ${order.orderId || 'N/A'}</p>
            <p style="margin: 3px 0;">Date: ${new Date(order.date).toLocaleDateString('en-GB')}</p>
            <p style="margin: 3px 0;">Place of Supply: ${ship.state || 'Gujarat'}</p>
          </div>
        </div>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: #2872A1; color: #ffffff; font-size:14px">
              <th style="border: 1px solid #9ca3af; padding: 8px;">#</th>
              <th style="border: 1px solid #9ca3af; padding: 8px; text-align: left;">Item name</th>
              <th style="border: 1px solid #9ca3af; padding: 8px;">HSN</th>
              <th style="border: 1px solid #9ca3af; padding: 8px;">Quantity</th>
              <th style="border: 1px solid #9ca3af; padding: 8px; text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody style="background-color: #CBDDE9; color: #10367D; font-size:12px">
            ${items.map((item, index) => `
              <tr>
                <td style="border: 1px solid #9ca3af; padding: 8px; text-align: center;">${index + 1}</td>
                <td style="border: 1px solid #9ca3af; padding: 8px; font-weight: bold;">${item.name}</td>
                <td style="border: 1px solid #9ca3af; padding: 8px; text-align: center;">${item.hsn || 'N/A'}</td>
                <td style="border: 1px solid #9ca3af; padding: 8px; text-align: center;">${item.quantity} Nos</td>
                <td style="border: 1px solid #9ca3af; padding: 8px; text-align: right;">₹ ${(item.price * item.quantity).toFixed(2)}</td>
              </tr>`).join('')}
            <tr>
                <td style="border: 1px solid #9ca3af; padding: 8px; text-align: center;">${items.length + 1}</td>
                <td style="border: 1px solid #9ca3af; padding: 8px; font-weight: bold;">Shipping Charges</td>
                <td style="border: 1px solid #9ca3af; padding: 8px; text-align: center;">996511</td>
                <td style="border: 1px solid #9ca3af; padding: 8px; text-align: center;">-</td>
                <td style="border: 1px solid #9ca3af; padding: 8px; text-align: right; font-weight: bold;">${shippingVal}</td>
            </tr>
            <tr style="background-color: #ffffff; color: #000; font-weight: bold;">
              <td colspan="3" style="border: 1px solid #9ca3af; padding: 8px; text-align: right;">Total</td>
              <td style="border: 1px solid #9ca3af; padding: 8px; text-align: center;">${items.reduce((acc, it) => acc + it.quantity, 0)}</td>
              <td style="border: 1px solid #9ca3af; padding: 8px; text-align: right; font-size: 16px;">₹ ${totalAmt.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
        <div style="padding: 16px; border-top: 1px solid #9ca3af;">
          <table style="width: 100%; border-collapse: collapse; border: 1px solid #9ca3af; font-size: 11px;">
            <tr style="background-color: #2872A1; color: #ffffff;">
              <th style="padding: 8px; text-align: left;">Tax type</th>
              <th style="padding: 8px; text-align: right;">Taxable amount</th>
              <th style="padding: 8px;">Rate</th>
              <th style="padding: 8px; text-align: right;">Tax amount</th>
            </tr>
            ${igst > 0 ? `
              <tr>
                <td style="padding: 8px; border: 1px solid #9ca3af;">IGST</td>
                <td style="padding: 8px; border: 1px solid #9ca3af; text-align: right;">₹ ${taxableAmount.toLocaleString()}</td>
                <td style="padding: 8px; border: 1px solid #9ca3af; text-align: center;">18.0%</td>
                <td style="padding: 8px; border: 1px solid #9ca3af; text-align: right;">₹ ${igst.toLocaleString()}</td>
              </tr>` : `
              <tr>
                <td style="padding: 8px; border: 1px solid #9ca3af;">CGST (9%)</td>
                <td style="padding: 8px; border: 1px solid #9ca3af; text-align: right;">₹ ${taxableAmount.toLocaleString()}</td>
                <td style="padding: 8px; border: 1px solid #9ca3af; text-align: center;">9.0%</td>
                <td style="padding: 8px; border: 1px solid #9ca3af; text-align: right;">₹ ${cgst.toLocaleString()}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border: 1px solid #9ca3af;">SGST (9%)</td>
                <td style="padding: 8px; border: 1px solid #9ca3af; text-align: right;">₹ ${taxableAmount.toLocaleString()}</td>
                <td style="padding: 8px; border: 1px solid #9ca3af; text-align: center;">9.0%</td>
                <td style="padding: 8px; border: 1px solid #9ca3af; text-align: right;">₹ ${sgst.toLocaleString()}</td>
              </tr>`}
          </table>
        </div>
        <div style="display: flex; background-color: #CBDDE9; border-top: 1px solid #9ca3af; color: #10367D;">
          <div style="width: 50%; padding: 16px; border-right: 1px solid #9ca3af; text-align: left;">
            <h3 style="font-weight: bold; margin-bottom: 5px; font-size: 10px;">INVOICE AMOUNT IN WORDS</h3>
            <p style="font-weight: bold; font-style: italic; margin: 0;">${numberToWords(totalAmt)}</p>
          </div>
          <div style="width: 50%; padding: 16px; text-align: right;">
            <h3 style="font-weight: bold; margin-bottom: 5px; font-size: 10px;">Amount</h3>
            <p style="font-size: 20px; font-weight: bold; margin: 0;">Total ₹ ${totalAmt.toLocaleString()}</p>
          </div>
        </div>
        <div style="padding: 16px; border-top: 1px solid #9ca3af; text-align: left; font-size: 11px;">
          <h3 style="font-weight: bold; margin-bottom: 5px; text-decoration: underline;">Terms and conditions</h3>
          <p style="margin: 2px 0;">1. Goods Return shall be taken back, only within 5 days from Delivery.</p>
          <p style="margin: 2px 0;">2. This is a Computer Generated Invoice. No Signature Required.</p>
          <p style="margin: 2px 0; font-weight: bold;">3. SUBJECT TO VALSAD JURISDICTION.</p>
        </div>
      </div>
    </div>`;

    const opt = {
      margin: 5,
      filename: `Invoice_${order.orderId || 'GBS'}.pdf`,
      image: { type: 'jpeg', quality: 1 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    if (mode === 'preview') {
      html2pdf().from(invoiceHTML).set(opt).outputPdf('bloburl').then(url => window.open(url, '_blank'));
    } else {
      html2pdf().from(invoiceHTML).set(opt).save();
    }
  };

  // --- 3. API & LOGIC ---

const handleStatusUpdate = async () => {
    // 1. Validation: Agar data khali hai toh aage mat badho
    if (!trackingId || !courierPartner) {
        showToast("Tracking ID and Courier name required!", "error");
        return;
    }

    try {
        setUpdating(true); // Button ko loading state mein daalo

        const response = await axios.post(backendUrl + '/api/order/status', 
            { 
                orderId: viewOrder._id, 
                status: orderStatus, 
                trackingId, 
                courierPartner 
            }, 
            { headers: { token } }
        );

        if (response.data.success) {
            showToast("Success! Status updated and Email sent.", "success");
            fetchOrders(); 
            setViewOrder(null);
            setTrackingId('');
            setCourierPartner('');
        } else {
            showToast(response.data.message, "error");
        }
    } catch (error) {
        console.error(error);
        showToast("Server error during update", "error");
    } finally {
        setUpdating(false); // Loading khatam
    }
};

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${backendUrl}/api/order/list`, { headers: { token } });
      
      if (response.data.success) {
        // Proper Sorting: b.date - a.date (Latest First)
        // Agar aapne backend mein 'date' ko timestamp rakha hai toh ye perfect chalega
        const sortedOrders = response.data.orders.sort((a, b) => b.date - a.date);
        
        setOrders(sortedOrders);
      }
    } catch (error) { 
      showToast("Sync Failed", 'error'); 
      console.error(error);
    } finally { 
      setLoading(false); 
    }
};

  useEffect(() => { if (token) fetchOrders(); }, [token]);
  useEffect(() => {
    if (viewOrder) { setTrackingId(viewOrder.trackingId || ''); setOrderStatus(viewOrder.status || 'Pending'); }
  }, [viewOrder]);

  const getDarkStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'bg-gradient-to-r from-green-200 to-green-400 text-green-900 border-green-300';
      case 'shipped': return 'bg-gradient-to-r from-blue-200 to-blue-400 text-blue-900 border-blue-300';
      default: return 'bg-gradient-to-r from-yellow-200 to-yellow-400 text-yellow-900 border-yellow-300';
    }
  };

  const filteredOrders = orders.filter(o => o.orderId?.toLowerCase().includes(searchTerm.toLowerCase()) || o.email?.toLowerCase().includes(searchTerm.toLowerCase()));

  // --- 4. RENDER UI ---
  return (
    <div className='relative font-gilroy'>
      <div className='lg:p-10 p-3 lg:px-30 flex justify-between items-center'>
        <div className='flex flex-col gap-2'>
          <h1 className='md:text-5xl text-4xl text-blue font-bold tracking-tighter uppercase '>Order Records</h1>
          <h1 className='text-neutral-500 md:text-md text-xs tracking-wide'>Manage customer fulfillments</h1>
        </div>
      </div>

      <div className='flex justify-center items-start h-150 md:px-0 sm:px-3 px-1'>
        <div className='h-150 2xl:w-400 xl:w-280 lg:w-190 md:w-175 w-full bg-white rounded-lg shadow-xl sm:p-2 p-1'>
          <div className='h-full flex flex-col gap-3 sm:p-3 p-1 w-full rounded-lg'>
            <div className='h-10 flex items-center px-5 rounded-lg border border-neutral-300 bg-neutral-50'>
              <div className='flex items-center gap-4 w-full'>
                <img className='sm:h-5 h-4' src={search_icon} alt="" />
                <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className='outline-none w-full bg-transparent font-bold text-sm' type="text" placeholder='Search by Order ID or Email' />
              </div>
            </div>

            <div className='h-full w-full overflow-y-scroll overflow-x-auto scrollbar-hide rounded-lg border border-neutral-300'>
              <div className='min-w-[900px] border-b text-xs md:text-[15px] bg-neutral-50 text-neutral-500 rounded-t-lg border-neutral-300 p-3 w-full h-12 grid grid-cols-[20%_25%_15%_12%_18%_10%] items-center'>
                <h1>Order ID</h1><h1>Customer</h1><h1>Date</h1><h1>Amount</h1><h1>Status</h1><h1 className='text-center'>Action</h1>
              </div>

              <div className='min-w-[900px]'>
                {loading ? (<div className='p-10 text-center text-neutral-400 font-bold'>Syncing GBS...</div>) :
                  filteredOrders.map((order) => (
                    <div key={order._id} className='border-b md:text-[16px] text-[10px] bg-white hover:bg-neutral-50 cursor-pointer transition-colors border-neutral-300 sm:p-3 p-1 w-full sm:h-15 h-12 grid grid-cols-[20%_25%_15%_12%_18%_10%] items-center'>
                      <div className='font-bold text-blue tracking-tight uppercase'>{order.orderId}</div>
                      <div className='truncate pr-2 font-medium'>{order.email}</div>
                      <div className='text-neutral-400 font-bold'>{new Date(order.date).toLocaleDateString()}</div>
                      <div className='font-black text-neutral-900'>₹{order.amount.toLocaleString()}</div>
                      <div><span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${getDarkStatusStyle(order.status)}`}>{order.status || 'Pending'}</span></div>
                      <div className='flex justify-center items-center relative'>
                        <button onClick={() => setActiveMenu(activeMenu === order._id ? null : order._id)} className='p-2 hover:bg-neutral-100 rounded-lg'><MoreVertical size={18} /></button>
                        <AnimatePresence>
                          {activeMenu === order._id && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute right-10 top-0 w-48 bg-white border border-neutral-200 shadow-2xl rounded-xl z-50 overflow-hidden">
                              <button onClick={() => { setViewOrder(order); setActiveMenu(null); }} className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-neutral-50 text-blue border-b border-neutral-100 cursor-pointer text-left"><Eye size={16} /> View Details</button>
                              <button onClick={() => { generateInvoice(order, 'preview'); setActiveMenu(null); }} className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-neutral-50 text-dark border-b border-neutral-100 cursor-pointer text-left"><FileText size={16} className="text-blue" /> Preview Invoice</button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- OLD VIEW MODEL FULL (RESTORED) --- */}
      <AnimatePresence>
        {viewOrder && (
          <div className='fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-blue/20 backdrop-blur-md'>
            <motion.div initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} className='bg-white w-full max-w-6xl rounded-t-[2rem] sm:rounded-[2rem] shadow-2xl overflow-hidden h-[90vh] sm:max-h-[85vh] flex flex-col border-t-8 border-blue'>

              <div className='p-6 sm:p-10 border-b flex justify-between items-center bg-white sticky top-0 z-10'>
                <div>
                  <h2 className='text-2xl sm:text-4xl font-black text-blue uppercase tracking-tighter'>Order # {viewOrder.orderId}</h2>
                  <p className='text-[10px] font-black text-neutral-400 uppercase tracking-widest mt-1'>{viewOrder.status}</p>
                </div>
                <button onClick={() => setViewOrder(null)} className='p-3 bg-neutral-100 rounded-full cursor-pointer'><X size={24} /></button>
              </div>

              <div className='p-6 sm:p-12 overflow-y-auto scrollbar-hide flex-1'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16'>

                  {/* Column 1: Consignee */}
                  <div className='space-y-4'>
                    <h3 className='text-[10px] font-black uppercase text-blue tracking-[0.3em] border-b pb-2'>Consignee</h3>
                    <div className='space-y-1'>
                      <p className='text-2xl font-black text-neutral-900 uppercase'>{viewOrder.address?.shipping?.firstName} {viewOrder.address?.shipping?.lastName}</p>
                      <p className='text-sm font-bold text-neutral-500'>{viewOrder.email}</p>
                      <p className='text-sm font-bold text-neutral-500'>{viewOrder.phone}</p>
                      <p className='text-xs font-black text-blue mt-3 bg-blue/5 px-3 py-1 rounded-lg inline-block '>GST: {viewOrder.address?.shipping?.gstin || 'None'}</p>
                    </div>
                  </div>

                  {/* Column 2: Logistics */}
                  <div className='space-y-10'>
                    <div className='space-y-4'>
                      <h3 className='text-[10px] font-black uppercase text-blue tracking-[0.3em] border-b pb-2'>Logistics</h3>
                      <div className='p-4 bg-neutral-50 border-2 border-neutral-100 rounded-2xl flex justify-between items-center'>
                        <div>
                          <p className='text-[10px] font-black text-neutral-400 uppercase'>Mode</p>
                          <p className='text-sm font-black text-neutral-900 uppercase '>{viewOrder.shippingMethod || 'Standard'}</p>
                        </div>
                        <div className='text-right'>
                          <p className='text-[10px] font-black text-neutral-400 uppercase'>Charge</p>
                          <p className='text-sm font-black text-blue uppercase'>{viewOrder.taxDetails?.shippingFee === 'TO-PAY' ? 'TO-PAY' : `₹${viewOrder.taxDetails?.shippingFee}`}</p>
                        </div>
                      </div>
                    </div>
                    <div className='space-y-2'>
                      <h3 className='text-[10px] font-black uppercase text-neutral-400 tracking-[0.2em]'>Destination</h3>
                      <p className='text-sm font-bold text-neutral-700 uppercase '>{viewOrder.address?.shipping?.streetAddress}, {viewOrder.address?.shipping?.city}</p>
                      <p className='text-sm font-black text-neutral-900 uppercase'>PIN: {viewOrder.address?.shipping?.zipCode}</p>
                    </div>

                    <div className='space-y-4 pt-6 border-t-2 border-neutral-50'>


                      <h3 className='text-[10px] font-black uppercase text-blue tracking-[0.3em]'>Update Fulfillment</h3>

                      {/* NAYA INPUT: Courier Partner */}
                      <input
                        type="text"
                        value={courierPartner}
                        onChange={(e) => setCourierPartner(e.target.value)}
                        placeholder="Courier Partner Name (e.g. Delhivery, BlueDart) *"
                        className="w-full p-4 bg-neutral-50 border-2 border-neutral-100 rounded-xl outline-none focus:border-blue text-xs font-black uppercase tracking-widest transition-all mb-2"
                      />

                      <h3 className='text-[10px] font-black uppercase text-blue tracking-[0.3em]'>Update Fulfillment</h3>
                      <input type="text" value={trackingId} onChange={(e) => setTrackingId(e.target.value)} placeholder="Enter Tracking ID *" className="w-full p-4 bg-neutral-50 border-2 border-neutral-100 rounded-xl outline-none focus:border-blue text-xs font-black uppercase" />
                      <div className='flex gap-2'>
                        {['Shipped', 'Delivered'].map((status) => (
                          <button key={status} onClick={() => setOrderStatus(status)} className={`flex-1 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 ${orderStatus === status ? 'bg-blue border-blue text-white shadow-lg shadow-blue/20' : 'bg-white border-neutral-100 text-neutral-400'}`}>{status}</button>
                        ))}
                      </div>
                      <button 
    disabled={!trackingId || updating}
    onClick={handleStatusUpdate}
    className={`w-full py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all 
        ${trackingId && !updating ? 'bg-neutral-900 text-white cursor-pointer shadow-xl' : 'bg-neutral-100 text-neutral-300 cursor-not-allowed'}`}
>
    {updating ? (
        <div className="flex items-center justify-center gap-2">
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
            Sending Mail...
        </div>
    ) : (
        "Confirm Update —"
    )}
</button>
                    </div>
                  </div>

                  {/* Column 3: Manifest */}
                  <div className='space-y-4'>
                    <h3 className='text-[10px] font-black uppercase text-blue tracking-[0.3em] border-b pb-2'>Manifest</h3>
                    <div className='space-y-3'>
                      {viewOrder.items.map((item, i) => (
                        <div key={i} className='flex justify-between items-center border-b border-neutral-50 pb-3'>
                          <div>
                            <p className='text-[11px] font-black text-neutral-900 uppercase '>{item.name}</p>
                            <p className='text-[9px] font-bold text-neutral-400 uppercase'>Qty: {item.quantity}</p>
                          </div>
                          <p className='text-sm font-black text-neutral-900'>₹{(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Modal Footer with Action Buttons */}
              <div className='p-8 sm:p-12 bg-neutral-50 border-t flex flex-col md:flex-row justify-between items-center gap-6'>
                <div className='text-center md:text-left'>
                  <p className='text-[10px] font-black uppercase text-neutral-400 tracking-[0.4em]'>Total Payable</p>
                  <h2 className='text-5xl sm:text-7xl font-black text-blue tracking-tighter'>₹{viewOrder.amount.toLocaleString()}</h2>
                </div>
                <div className='flex gap-3 w-full md:w-auto'>
                  <button onClick={() => generateInvoice(viewOrder, 'preview')} className='flex-1 md:flex-none py-5 px-10 bg-white border-2 border-neutral-900 text-neutral-900 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-neutral-900 hover:text-white transition-all'>Preview</button>
                  <button onClick={() => generateInvoice(viewOrder, 'download')} className='flex-1 md:flex-none py-5 px-10 bg-blue text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-blue/20 hover:scale-105 transition-all'>Print</button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Orders;