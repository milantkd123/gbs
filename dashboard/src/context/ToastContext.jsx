import { createContext, useContext, useState, useCallback } from "react";
import ToastContainer from "../ToastContainer.jsx";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  // useCallback use kiya hai taaki functions unnecessary re-render na hon
  const showToast = useCallback((message, type = "success", duration = 3000) => {
    
    // FIX: Date.now() ki jagah randomUUID use karein (Collision Proof)
    const id = crypto.randomUUID(); 

    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }
  return context;
};