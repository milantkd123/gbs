import React, { useContext, useState, useEffect } from 'react';
import './App.css';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode'; 
import axios from 'axios'; // 1. Axios import kiya

// Saare Pages
import Dashboard from './pages/Dashboard.jsx';
import Addproduct from './pages/Addproduct.jsx';
import ContactChat from './pages/ContactChat.jsx';
import Customers from './pages/Customers.jsx';
import Orders from './pages/Orders.jsx';
import Products from './pages/Products.jsx'; 
import ViewOrder from './pages/ViewOrder.jsx';
import Login from './pages/Login.jsx';

// Components
import Navbar from './components/Header/Navbar.jsx';
import Sidebar from './components/Header/Sidebar.jsx';
import { Editproducut } from './components/Content/Products/Editproduct.jsx';

// Context
import { ShopContext } from './context/Shopcontext.jsx';
import { useToast } from './context/ToastContext.jsx'; 

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { token, setToken } = useContext(ShopContext); 
  const { showToast } = useToast();
  const navigate = useNavigate();

  // --- LOGOUT LOGIC ---
  const handleLogout = (reason) => {
    setToken('');
    localStorage.removeItem('token');
    if (reason === 'expired') {
      showToast("Session Expired. Please login again", "error");
    }
    navigate('/'); 
  };

  // --- 2. AXIOS INTERCEPTOR (Reactive Check) ---
  useEffect(() => {
    const interceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        // Agar koi bhi API call 401 error deti hai
        if (error.response && error.response.status === 401) {
          handleLogout('expired');
        }
        return Promise.reject(error);
      }
    );

    // Cleanup: Interceptor ko remove karna zaruri hai
    return () => axios.interceptors.response.eject(interceptor);
  }, []);

useEffect(() => {
  if (token) {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000;
    const timeLeft = decoded.exp - currentTime;


    if (timeLeft <= 0) {
      handleLogout('expired');
    }
  }
}, [token]);

  return (
    <div className="bg-sky min-h-screen w-full overflow-hidden scrollbar-hide font-gilroy">
      {!token ? (
        <Login />
      ) : (
        <>
          <Navbar />
          <div className={`hidden md:block fixed top-24 left-2 z-40 transition-all duration-500
            ${sidebarOpen ? 'xl:w-60 md:w-50' : 'xl:w-20 w-10'}
          `}>
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          </div>

          <div className={`transition-all md:mt-24 mt-20 duration-500 
            ${sidebarOpen ? 'xl:ml-65 md:ml-55' : 'xl:ml-15 md:ml-10'}
          `}>
            <Routes>
              <Route path='/' element={<Dashboard />} />
              <Route path='/products' element={<Products />} />
              <Route path='/products/add-new' element={<Addproduct />} />
              <Route path='/products/edit/:id' element={<Editproducut />} />
              <Route path='/orders' element={<Orders />} />
              <Route path='/order/view' element={<ViewOrder />} />
              <Route path='/customers' element={<Customers />} />
              <Route path='/contact-query' element={<ContactChat />} />
            </Routes>
          </div>
        </>
      )}
    </div>
  );
};

export default App;