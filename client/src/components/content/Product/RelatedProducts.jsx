import React, { useContext, useMemo } from 'react';
import { ShopContext } from '../../../context/Shopcontext';
import ProductCard from '../ProductCard';
import { motion } from 'framer-motion';

const RelatedProducts = ({ currentProduct }) => {
    const { products, backendUrl } = useContext(ShopContext);

    const displayProducts = useMemo(() => {
        if (!currentProduct || !products || products.length === 0) return [];

        const currentCat = currentProduct.category?.toLowerCase() || "";

        // 1. Try to find products in the SAME category
        let related = products.filter((item) => 
            item.category?.toLowerCase() === currentCat && 
            item._id !== currentProduct._id
        );

        // 2. FALLBACK: If category is empty, show other products so the UI isn't empty
        if (related.length === 0) {
            // Shows other products except the current one
            related = products
                .filter(item => item._id !== currentProduct._id)
                .slice(0, 5);
        }

        return related.slice(0, 5);
    }, [currentProduct, products]);

    // Safety: If there are absolutely no products in the database at all
    if (displayProducts.length === 0) return null;

    return (
        <section className="bg-white py-20 border-t border-neutral-100">
            {/* --- YOUR PREMIUM HEADING --- */}
            <div className="pt-10 pb-12 px-1 sm:px-10 max-w-[2000px] mx-auto">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-2"
                >
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-neutral-900 tracking-tighter uppercase leading-none">
                        Related <span className="text-neutral-400">Products</span>
                    </h1>
                    <div className="sm:h-1.5 h-1 w-20 bg-blue mt-4 rounded-full" />
                </motion.div>
            </div>

            {/* --- PRODUCT GRID --- */}
            <div className="max-w-[2000px] mx-auto px-4 sm:px-10">
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-12 w-full'>
                    {displayProducts.map((item) => (
                        <div key={item._id} onClick={() => window.scrollTo(0,0)}>
                            <ProductCard
                                id={item._id}
                                name={item.name}
                                price={item.price}
                                labelUsage={item.labelUsage}
                                image={`${backendUrl}/uploads/${item.images[0]}`}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RelatedProducts;