import { createContext, useEffect, useState } from "react";
import { useToast } from './ToastContext';
import axios from "axios";

// This is the variable your components were looking for
const backendUrl = import.meta.env.VITE_API_URL;
export const ShopContext = createContext();

const ShopContextProvider = (props) => {
    const { showToast } = useToast();
    const [products, setProducts] = useState([]);
    const currency = '₹'; // Added currency to prevent destructuring errors

    // --- PERSISTENCE LOGIC: INITIALIZE FROM LOCALSTORAGE ---
    const [token, setToken] = useState(localStorage.getItem('token') || "");
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('cartItems');
        return savedCart ? JSON.parse(savedCart) : {};
    });

    // --- 1. SYNC TOKEN & CART TO LOCALSTORAGE ---
    useEffect(() => {
        if (token) {
            localStorage.setItem('token', token);
        } else {
            localStorage.removeItem('token');
        }
    }, [token]);

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    // --- 2. FETCH PRODUCTS ---
    const getProductsData = async () => {
        try {
            const response = await axios.get(`${backendUrl}/api/products/list`);
            if (response.data.success) {
                setProducts(response.data.products);
            }
        } catch (error) {
            console.log("Error fetching products:", error);
        }
    };

    useEffect(() => {
        getProductsData();
    }, []);

    // --- 3. CART ACTIONS (Kept exactly as yours) ---
    const addToCart = (itemId, qty = 1) => {
        let cartData = { ...cartItems };
        const quantityToAdd = Number(qty);

        if (cartData[itemId]) {
            cartData[itemId] += quantityToAdd;
        } else {
            cartData[itemId] = quantityToAdd;
        }

        setCartItems(cartData);
        showToast(`Item added to cart`, "success");
    };

    const removeFromCart = (itemId) => {
        let cartData = { ...cartItems };
        if (!cartData[itemId]) return;

        if (cartData[itemId] > 1) {
            cartData[itemId] -= 1;
            showToast("Item quantity decreased", "info");
        } else {
            delete cartData[itemId];
            showToast("Item removed from cart", "error");
        }
        setCartItems(cartData);
    };

    const deleteFromCart = (itemId) => {
        let cartData = { ...cartItems };
        if (cartData[itemId]) {
            delete cartData[itemId];
            setCartItems(cartData);
            showToast("Product removed from bag", "error");
        }
    };

    const getCartCount = () => {
        let totalCount = 0;
        for (const items in cartItems) {
            if (cartItems[items] > 0) {
                totalCount += cartItems[items];
            }
        }
        return totalCount;
    };

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const itemId in cartItems) {
            let itemInfo = products.find((product) => product._id === itemId);
            try {
                if (cartItems[itemId] > 0 && itemInfo) {
                    totalAmount += itemInfo.price * cartItems[itemId];
                }
            } catch (error) {
                console.error("Error calculating amount:", error);
            }
        }
        return totalAmount;
    };

    const logout = () => {
        setToken("");
        setCartItems({});
        localStorage.removeItem('token');
        localStorage.removeItem('cartItems');
        showToast("Logged out successfully", "info");
    };

    // --- 4. THE VALUE OBJECT (Crucial: Includes all missing keys) ---
    const value = {
        products,
        backendUrl, // Now exported
        currency,   // Now exported
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        deleteFromCart,
        getCartCount,
        getCartAmount,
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