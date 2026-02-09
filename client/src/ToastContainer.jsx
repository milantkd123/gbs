import { motion, AnimatePresence } from "framer-motion";
import success from "/assets/svg/success.svg";
import warning from "/assets/svg/warning.svg";
import error from "/assets/svg/error.svg";
import info from "/assets/svg/info.svg";

const toastStyles = {
    success:
        "bg-gradient-to-r from-green-50 to-green-100 shadow-md shadow-green-700 border border-green-300 text-green-800",
    error:
        "bg-gradient-to-r from-red-100 to-red-200 shadow-md shadow-red-700 border border-red-300 text-red-800",
    warning:
        "bg-gradient-to-r from-yellow-100 to-yellow-200 shadow-md shadow-yellow-700 border border-yellow-300 text-yellow-900",
    info:
        "bg-gradient-to-r from-blue-100 to-blue-200 shadow-md shadow-blue-700 border border-blue-300 text-blue-800",
};

const toastIcons = {
    success,
    error,
    warning,
    info,
};

const ToastContainer = ({ toasts }) => {
    return (
        <div className="fixed lg:top-30 top-20 lg:right-7 right-4 z-50 space-y-3">
            <AnimatePresence>
                {[...toasts].reverse().map((toast, index) => (
                    <motion.div
                        key={toast.id}
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{
                            opacity: 1,
                            y: index * 8,            // pushes older toasts back
                            scale: 1 - index * 0.04, // slight scale down
                            zIndex: 100 - index,     // newest always on top
                        }}
                        exit={{ opacity: 0.1, x: 400 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className={`absolute right-0 px-4 py-3 xl:w-72 md:w-50 sm:w-45 w-75 flex items-center gap-3 rounded-xl backdrop-blur-xs pointer-events-auto ${toastStyles[toast.type]}`}
                    >
                        {/* Icon */}
                        <img
                            className="h-6 w-6"
                            src={toastIcons[toast.type]}
                            alt={toast.type}
                        />

                        {/* Message */}
                        <p className="flex-1 text-sm font-medium">
                            {toast.message}
                        </p>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default ToastContainer;
