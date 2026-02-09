import React, { useContext, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../../context/Shopcontext';

const SuggestedSetup = ({ currentProduct }) => {
    const { products, backendUrl } = useContext(ShopContext);

    const setupProducts = useMemo(() => {
        if (!currentProduct || !products || products.length === 0) return [];

        const currentCat = currentProduct.category?.toLowerCase() || "";
        
        const allPrinters = products.filter(p => 
            (p.category.toLowerCase().includes('printer') || p.category.toLowerCase().includes('machine')) && 
            p._id !== currentProduct._id
        );
        const allRibbons = products.filter(p => 
            p.category.toLowerCase().includes('ribbon') && 
            p._id !== currentProduct._id
        );
        const allLabels = products.filter(p => 
            p.category.toLowerCase().includes('label') && 
            !p.category.toLowerCase().includes('printer') && 
            p._id !== currentProduct._id
        );

        const selection = [];

        if (currentCat.includes('label') && !currentCat.includes('printer')) {
            if (allPrinters.length > 0) selection.push(allPrinters[Math.floor(Math.random() * allPrinters.length)]);
            if (allRibbons.length > 0) selection.push(allRibbons[Math.floor(Math.random() * allRibbons.length)]);
        } 
        else if (currentCat.includes('ribbon')) {
            if (allPrinters.length > 0) selection.push(allPrinters[Math.floor(Math.random() * allPrinters.length)]);
            if (allLabels.length > 0) selection.push(allLabels[Math.floor(Math.random() * allLabels.length)]);
        }
        else if (currentCat.includes('printer') || currentCat.includes('part')) {
            if (allRibbons.length > 0) selection.push(allRibbons[Math.floor(Math.random() * allRibbons.length)]);
            if (allLabels.length > 0) selection.push(allLabels[Math.floor(Math.random() * allLabels.length)]);
        }

        return selection.filter(Boolean);
    }, [currentProduct, products]);

    if (setupProducts.length === 0) return null;

    return (
        <section className="bg-white border-t border-neutral-100">
            {/* --- PREMIUM HEADING --- */}
            <div className="pt-24 pb-12 px-1 sm:px-10 max-w-[2000px] mx-auto">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-2"
                >
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-neutral-900 tracking-tighter uppercase leading-none">
                        Complete <span className="text-neutral-400">The Setup</span>
                    </h1>
                    <div className="sm:h-1.5 h-1 w-20 bg-blue mt-4 rounded-full" />
                </motion.div>
            </div>

            {/* --- ECOSYSTEM GRID --- */}
            <div className="max-w-[2000px] mx-auto px-4 sm:px-10 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
                    {setupProducts.map((item) => (
                        <motion.div 
                            key={item._id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <Link
                                to={`/product/${item._id}`}
                                // --- SCROLL TO TOP ON CLICK ---
                                onClick={() => window.scrollTo(0, 0)}
                                className="group relative flex items-center bg-white p-4 sm:p-8 rounded-[2rem] border border-neutral-100 transition-all duration-500 hover:border-blue hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]"
                            >
                                {/* Product Image */}
                                <div className="relative w-28 h-28 sm:w-48 sm:h-48 bg-neutral-50 rounded-[1.5rem] overflow-hidden flex-shrink-0 border border-neutral-100 transition-all duration-500 group-hover:scale-95">
                                    <img
                                        src={`${backendUrl}/uploads/${item.images[0]}`}
                                        className="w-full h-full object-contain p-2 sm:p-4 mix-blend-multiply"
                                        alt={item.name}
                                        onError={(e) => { e.target.src = "/assets/placeholder.png" }}
                                    />
                                </div>

                                {/* Content */}
                                <div className="ml-6 sm:ml-10 flex flex-col justify-center flex-grow py-2">
                                    <div className="space-y-1 sm:space-y-2">
                                        <span className="text-[9px] sm:text-[11px] font-black text-blue uppercase tracking-widest">
                                            Required Pairing
                                        </span>
                                        <h3 className="text-lg sm:text-3xl font-black text-neutral-900 tracking-tighter uppercase leading-tight line-clamp-1 italic">
                                            {item.name}
                                        </h3>
                                        <p className="text-xl sm:text-3xl font-black text-neutral-900 tracking-tighter">
                                            ₹{item.price}
                                        </p>
                                    </div>

                                    {/* Action Icon */}
                                    <div className="mt-4 sm:mt-8 flex items-center gap-4">
                                        <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border border-neutral-200 flex items-center justify-center transition-all duration-300 group-hover:bg-blue group-hover:border-blue group-hover:text-white">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                        </div>
                                        <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] text-neutral-400 group-hover:text-neutral-900 transition-colors">
                                            Add To Kit
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SuggestedSetup;