import React, { useContext, useEffect, useState } from 'react';
import ProductCard from '../ProductCard';
import { ShopContext } from '../../../context/Shopcontext';
import { motion } from 'framer-motion';

const BestSelling = () => {
    const { products, backendUrl } = useContext(ShopContext);
    const [bestSellers, setBestSellers] = useState([]);

    useEffect(() => {
        // Filter and limit to exactly 15 products
        const filtered = products.filter((item) => item.bestseller === true);
        setBestSellers(filtered.slice(0, 15));
    }, [products]);

    // Animation Variants for the Staggered Grid
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1, // Each card appears 0.1s after the previous one
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
    };

    return (
        <section className="bg-white overflow-hidden">
            {/* --- PREMIUM HEADING --- */}
            <div className="pt-24 pb-12 px-1 sm:px-10 max-w-[2000px] mx-auto">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-2"
                >
                   
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-neutral-900 tracking-tighter uppercase leading-none">
                        Best <span className="text-neutral-400 ">Selling</span>
                    </h1>
                    <div className="sm:h-1.5 h-1 w-20 bg-blue mt-4 rounded-full" />
                </motion.div>
            </div>

            {/* --- ANIMATED GRID --- */}
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-16 w-full px-4 sm:px-10 pb-24'
            >
                {bestSellers.map((item) => (
                    <motion.div key={item._id} variants={itemVariants}>
                        <ProductCard
                            id={item._id}
                            name={item.name}
                            price={item.price}
                            labelUsage={item.labelUsage}
                            image={`${backendUrl}/uploads/${item.images[0]}`}
                        />
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

export default BestSelling;