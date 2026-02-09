import React, { useContext } from 'react' // Added useContext
import { Link } from 'react-router-dom'
import { ShopContext } from '../../context/Shopcontext';

const ProductCard = ({ id, image, name, price, labelUsage }) => {

    const { addToCart } = useContext(ShopContext);

    return (
        <div className="group relative flex flex-col w-full h-full bg-white rounded-md sm:rounded-xl border border-neutral-100 transition-all duration-300 sm:hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] sm:hover:-translate-y-1">

            {/* --- IMAGE SECTION --- */}
            <div className="relative aspect-square w-full overflow-hidden bg-[#f9f9f9] rounded-t-md sm:rounded-t-xl">
                <Link to={`/product/${id}`} className="block w-full h-full">
                    <img
                        className="h-full w-full object-cover transition-transform duration-700 ease-out sm:group-hover:scale-110"
                        src={image}
                        alt={name}
                    />
                </Link>

                {/* Responsive Usage Tag */}
                {labelUsage && (
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
                        <span className="px-2 py-0.5 bg-white/90 backdrop-blur-xl text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-neutral-800 rounded-full shadow-sm border border-neutral-100">
                            {labelUsage}
                        </span>
                    </div>
                )}

                {/* MOBILE ONLY: Floating Cart Icon */}
                <button
                    onClick={(e) => { 
                        e.preventDefault(); 
                        addToCart(id); // Trigger logic
                    }}
                    className="sm:hidden absolute bottom-2 right-2 h-8 w-8 bg-neutral-900 rounded-full flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform cursor-pointer"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                </button>
            </div>

            {/* --- CONTENT SECTION --- */}
            <Link to={`/product/${id}`} className="flex flex-col flex-grow p-3 sm:p-5">
                <h3 className="text-sm sm:text-xl font-semibold text-neutral-800  line-clamp-2 min-h-[2.2rem] sm:min-h-[3rem] group-hover:text-blue transition-colors">
                    {name}
                </h3>

                <div className="mt-auto flex flex-col">
                    <span className="text-[10px] sm:text-[13px] text-neutral-400 line-through">₹{Math.round(price * 1.2)}</span>
                    <span className="text-lg sm:text-2xl font-bold text-neutral-900 tracking-tighter">
                        ₹{price.toLocaleString()}
                    </span>
                </div>
            </Link>

            {/* DESKTOP ONLY: Premium Slide-up Button */}
            <div className="hidden sm:block px-5 pb-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <button
                    onClick={() => addToCart(id)} // Trigger logic
                    className="w-full py-3 bg-neutral-900 text-white text-xs font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-blue cursor-pointer transition-colors shadow-lg"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default ProductCard