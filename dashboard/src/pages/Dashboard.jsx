import React, { useContext, useState, useEffect, useMemo } from 'react';
import { ShopContext } from '../context/Shopcontext';
import axios from 'axios';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  ShoppingBag, Clock, IndianRupee, Calendar, Activity
} from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { currency, backendUrl, token } = useContext(ShopContext);
  
  // States for Data
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState('weekly');
  const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0, pendingOrders: 0 });

  // --- 1. FETCH DATA DIRECTLY (Fix for Zero issue) ---
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(backendUrl + '/api/order/list', { headers: { token } });
      if (response.data.success) {
        const ordersData = response.data.orders;
        setAllOrders(ordersData);

        // Stats Calculation
        const sales = ordersData.reduce((acc, item) => acc + (Number(item.amount) || 0), 0);
        const pending = ordersData.filter(item => item.status !== 'Delivered').length;

        setStats({
          totalSales: sales,
          totalOrders: ordersData.length,
          pendingOrders: pending
        });
      }
    } catch (error) {
      console.error("Dashboard Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token]);

  // --- 2. CHART LOGIC (Real Data) ---
  const chartData = useMemo(() => {
    if (allOrders.length === 0) return [];

    const dataMap = {};
    allOrders.forEach(order => {
      const d = new Date(order.date);
      let label = "";

      if (timeframe === 'weekly') {
        label = d.toLocaleDateString('en-US', { weekday: 'short' });
      } else if (timeframe === 'thisMonth') {
        label = d.getDate().toString();
      } else {
        label = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      }
      dataMap[label] = (dataMap[label] || 0) + Number(order.amount);
    });

    return Object.keys(dataMap).map(key => ({
      label: key,
      sales: dataMap[key]
    }));
  }, [allOrders, timeframe]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-sky">
        <p className="text-blue font-black uppercase tracking-widest animate-pulse">Syncing GBS Analytics...</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 md:p-10 bg-sky min-h-screen font-gilroy">
      
      {/* --- TOP: 3 MAIN METRICS --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <MetricCard title="Total Sales" value={`${currency}${stats.totalSales.toLocaleString()}`} icon={<IndianRupee />} color="text-emerald-500" bg="bg-emerald-50" />
        <MetricCard title="Total Orders" value={stats.totalOrders} icon={<ShoppingBag />} color="text-blue" bg="bg-blue/5" />
        <MetricCard title="Pending" value={stats.pendingOrders} icon={<Clock />} color="text-red-500" bg="bg-red-50" />
      </div>

      {/* --- CENTER: CHART WITH GREEN EFFECT & THIN BORDER --- */}
      <div className="bg-white rounded-[3rem] border-[0.5px] border-neutral-200 shadow-2xl p-8 md:p-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic">Revenue Flow</h2>
            <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mt-1 flex items-center gap-2">
              <Activity size={12} className="text-emerald-500" /> Database Live Connection
            </p>
          </div>

          <div className="flex items-center gap-3 bg-neutral-50 p-2 rounded-2xl border-[0.5px] border-neutral-200">
            <Calendar size={16} className="text-neutral-400 ml-2" />
            <select 
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="bg-transparent outline-none text-[11px] font-black uppercase tracking-wider text-neutral-600 cursor-pointer pr-4"
            >
              <option value="weekly">Weekly View</option>
              <option value="thisMonth">Monthly View</option>
              <option value="all">All Records</option>
            </select>
          </div>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData.length > 0 ? chartData : [{label: 'No Data', sales: 0}]}>
              <defs>
                <linearGradient id="premiumGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 900}} dy={15} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
              <Tooltip 
                contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)'}}
                itemStyle={{fontWeight: '900', color: '#10b981'}}
              />
              <Area 
                type="monotone" 
                dataKey="sales" 
                stroke="#10b981" 
                strokeWidth={5} 
                fillOpacity={1} 
                fill="url(#premiumGreen)" 
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};

const MetricCard = ({ title, value, icon, color, bg }) => (
  <div className="bg-white p-10 rounded-[2.5rem] border-[0.5px] border-neutral-200 shadow-xl flex items-center justify-between group transition-all duration-500">
    <div className="space-y-1">
      <p className="text-[11px] font-black text-neutral-400 uppercase tracking-[0.25em]">{title}</p>
      <h3 className="text-4xl font-black text-slate-900 tracking-tighter italic">{value}</h3>
    </div>
    <div className={`p-5 rounded-[1.5rem] ${bg} ${color} shadow-sm border-[0.5px] border-neutral-100 group-hover:bg-blue group-hover:text-white transition-all duration-500`}>
      {React.cloneElement(icon, { size: 32 })}
    </div>
  </div>
);

export default Dashboard;