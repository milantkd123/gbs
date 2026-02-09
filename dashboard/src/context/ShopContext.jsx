import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  // 1. API Configuration
  const backendUrl = import.meta.env.VITE_API_URL;
  const currency = "₹";

  // 2. Authentication State
  const [token, setToken] = useState(localStorage.getItem('token') || "");

  // 3. Sync token with LocalStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  // 4. Global Logout function
  const logout = () => {
    setToken("");
    localStorage.removeItem('token');
  };

  const value = {
    backendUrl,
    currency,
    token,
    setToken,
    logout
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;