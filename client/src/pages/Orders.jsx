import React, { useContext, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import main_logo from '/assets/images/main_logo.jpg'
import {
  Package, Truck, Clock, LogOut, Box, Download
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/Shopcontext';
import html2pdf from 'html2pdf.js'; // Top par import karein

const Orders = () => {
  const { backendUrl, token, logout, currency } = useContext(ShopContext);
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };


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


  const generateInvoice = (order) => {
    if (!order) return;

    // 1. Data Processing
    const ship = order?.address?.shipping || {};
    const tax = order?.taxDetails || {};
    const items = order?.items || [];
    const totalAmt = Number(order.amount) || 0;

    // Shipping Logic: "TO-PAY" hone par Partner Name, warna Amount
    const isToPay = tax?.shippingFee === "TO-PAY";
    const shippingVal = isToPay ? (order.logisticsPartner || "Partner") : `₹ ${Number(tax.shippingFee || 0).toFixed(2)}`;

    const igst = Number(tax.igst) || 0;
    const cgst = Number(tax.cgst) || 0;
    const sgst = Number(tax.sgst) || 0;
    const totalTax = igst + cgst + sgst;
    const taxableAmount = totalAmt - totalTax;

    const customerName = (ship.companyName || `${ship.firstName || ''} ${ship.lastName || ''}`).trim();
    const displayAddress = `${ship.streetAddress || ''}, ${ship.city || ''}, ${ship.state || ''} - ${ship.zipCode || ''}`;

    // 2. Exact UI with DB HSN Fetching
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
    </div>
  `;

    // 3. Final Output
    const opt = {
      margin: 5,
      filename: `Invoice_${order.orderId || 'GBS'}.pdf`,
      image: { type: 'jpeg', quality: 1 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().from(invoiceHTML).set(opt).save();
  };

  const fetchOrders = async () => {
    try {
      if (!token) return;
      const response = await axios.post(backendUrl + '/api/order/user-orders', {}, { headers: { token } });
    if (response.data.success) {
        // Data ko date ke basis par sort karein (Latest First)
        const sortedData = response.data.orders.sort((a, b) => new Date(b.date) - new Date(a.date));
        setOrderData(sortedData);
      }
    } catch (error) {
      console.error("Order fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [token]);

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'shipped': return 'bg-blue-50 text-blue border-blue-100';
      case 'out for delivery': return 'bg-purple-50 text-purple-600 border-purple-100';
      default: return 'bg-amber-50 text-amber-600 border-amber-100';
    }
  };

  if (loading && token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB]">
        <Box className="animate-bounce text-neutral-300" size={48} />
      </div>
    );
  }

  return (
    <div className="bg-[#F9FAFB] min-h-screen pt-20 md:pt-28 pb-24 px-4 md:px-10 font-gilroy text-neutral-900">
      <div className="max-w-[1200px] mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-6 md:gap-8">
          <div className="border-l-4 md:border-l-8 border-neutral-900 pl-4 md:pl-8">
            <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none">Records</h1>
            <div className="flex items-center gap-3 mt-3 md:mt-4">
              <span className="h-2 w-2 rounded-full bg-blue animate-pulse" />
              <p className="text-neutral-500 font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-[8px] md:text-[10px]">GBS Portal • {orderData.length} Order Found</p>
            </div>
          </div>
          <div className="w-full md:w-auto">
            {token && (
              <button onClick={handleLogout} className="group w-full md:w-auto flex items-center justify-center gap-3 px-6 md:px-8 py-3 md:py-4 bg-white border-2 border-neutral-100 rounded-xl md:rounded-2xl text-[10px] md:text-[11px] font-black uppercase tracking-widest hover:border-red-500 hover:text-red-500 cursor-pointer transition-all shadow-sm">
                <LogOut size={16} />Terminate Session
              </button>
            )}
          </div>
        </header>

        {token ? (
          <div className="space-y-6 md:space-y-10">
            {orderData.length > 0 ? (
              orderData.map((order, index) => (
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} key={order._id} className="bg-white border border-neutral-200 rounded-[1.5rem] md:rounded-[2.5rem] shadow-sm overflow-hidden">
                  <div className="px-5 md:px-10 py-4 md:py-6 bg-neutral-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100">
                    <div className="flex flex-row items-center gap-6 md:gap-10">
                      <div>
                        <p className="text-[8px] md:text-[9px] font-black text-neutral-400 uppercase tracking-widest mb-1">Order id</p>
                        <p className="text-sm md:text-base font-black tracking-wide text-blue">{order.orderId || `GBS-${order._id.slice(-6).toUpperCase()}`}</p>
                      </div>
                      <div className="hidden sm:block w-px h-8 md:h-10 bg-neutral-200" />
                      <div>
                        <p className="text-[8px] md:text-[9px] font-black text-neutral-400 uppercase tracking-widest mb-1">Order On</p>
                        <p className="text-sm md:text-base font-bold text-neutral-600">{new Date(order.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                      </div>
                    </div>
                    <div className='flex items-center gap-2'>
                      <h1 className='text-sm md:text-base text-neutral-600'>Status</h1>
                      <h1 className={`w-fit px-4 md:px-6 py-1.5 md:py-2 rounded-full border-2 text-[8px] md:text-[10px] font-black uppercase tracking-widest shadow-sm ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </h1>
                    </div>
                  </div>

                  <div className="p-5 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
                    <div className="lg:col-span-7 space-y-4 md:space-y-6">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-4 md:gap-6 p-2 md:p-4 rounded-2xl md:rounded-3xl hover:bg-neutral-50/50 transition-all">
                          <div className="w-14 h-14 md:w-20 md:h-20 bg-white border border-neutral-100 rounded-xl md:rounded-2xl p-2 flex-shrink-0">
                            <img src={`${backendUrl}/uploads/${item.images?.[0]}`} className="w-full h-full object-contain" alt="" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-sm md:text-base font-black uppercase mb-0.5 md:mb-1">{item.name}</h4>
                            <span className="text-[9px] md:text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Qty: {item.quantity}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-between lg:border-l lg:pl-12 border-neutral-100">
                      <div className="mb-6 md:mb-8">
                        <p className="text-[9px] md:text-[10px] font-black uppercase text-neutral-400 tracking-[0.3em] mb-1 md:mb-2">Total Value</p>
                        <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-neutral-900">{currency}{order.amount.toLocaleString()}</h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                        {/* --- Track Logistics Button: Visible only when Shipped or Out for Delivery --- */}
                        {(order.status?.toLowerCase() === 'shipped' || order.status?.toLowerCase() === 'out for delivery' || order.status?.toLowerCase() === 'delivered') && (
                          <button
                            onClick={() => window.open(`https://shreenandancourier.com/track-shipment/${order.trackingId}`, '_blank')}
                            className="flex items-center cursor-pointer justify-center gap-3 py-4 md:py-5 bg-neutral-900 text-white rounded-xl md:rounded-[1.2rem] text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:bg-blue transition-all active:scale-95 shadow-lg shadow-blue-100/20"
                          >
                            <Truck size={16} /> Track Logistics
                          </button>
                        )}
                        <button onClick={() => generateInvoice(order)} className="flex items-center justify-center gap-3 py-4 md:py-5 bg-white border-2 border-neutral-900 text-neutral-900 rounded-xl md:rounded-[1.2rem] text-[9px] md:text-[10px] font-black uppercase tracking-widest cursor-pointer hover:bg-neutral-900 hover:text-white transition-all active:scale-95">
                          <Download size={16} /> Tax Invoice
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-20 md:py-40 bg-white border-2 border-dashed border-neutral-200 rounded-[2rem] md:rounded-[4rem] px-6">
                <Package className="mx-auto text-neutral-200 mb-6 md:mb-8" size={40} />
                <h3 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter">No Active Manifests</h3>
                <button onClick={() => navigate('/all-products')} className="mt-6 md:mt-8 px-8 md:px-10 py-3 md:py-4 bg-neutral-900 text-white rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-widest">Procure Items —</button>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-neutral-900 rounded-[2rem] md:rounded-[4rem] p-10 md:p-16 text-center">
            <Clock className="mx-auto text-blue mb-6 md:mb-8 animate-pulse" size={64} />
            <h2 className="text-3xl md:text-5xl font-black uppercase text-white mb-6">Log in or Signup to view history</h2>
            <button onClick={() => navigate('/login')} className="px-10 md:px-14 py-4 md:py-6 bg-white hover:bg-blue cursor-pointer hover:text-white text-black rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-[11px]">Login / Signup</button>
          </div>
        )}
      </div>


    </div>
  );
};

export default Orders;