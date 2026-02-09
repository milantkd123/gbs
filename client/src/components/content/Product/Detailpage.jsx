import React, { useState, useContext, useEffect, useRef, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShopContext } from '../../../context/Shopcontext';
import { useToast } from '../../../context/ToastContext.jsx';
import Info from './Info';
import SuggestedSetup from './SuggestedSetup';
import BulkInquiry from './BulkInquiry';
import RelatedProducts from './RelatedProducts';

const Detailpage = () => {
    const { showToast } = useToast();
    const [expanded, setExpanded] = useState(false);
    const [isClamped, setIsClamped] = useState(false);
    const [qty, setQty] = useState(1);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [zoomPos, setZoomPos] = useState({ x: 0, y: 0, show: false });
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
    const descriptionRef = useRef(null);
    const containerRef = useRef(null);

    const { id } = useParams();

    // --- ADDED: addToCart from context ---
    const { products, backendUrl, addToCart } = useContext(ShopContext);

    const [productData, setProductData] = useState(false);
    const [mainImage, setMainImage] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);

    const [selectedCore, setSelectedCore] = useState(1);
    const [selectedBulk, setSelectedBulk] = useState(1);

    const PRICING_CONFIG = {
        // --- UPDATED: Fixed 10rs Premium ---
        CORE_PREMIUM_AMT: 10,
        LABEL_DISCOUNTS: { 1: 0, 3: 0, 10: 0.05, 20: 0.07, 30: 0.08, 50: 0.10, 100: 0.15 },
        RIBBON_DISCOUNTS: { 1: 0, 3: 0.03, 10: 0.05, 20: 0.10, 50: 0.15 }
    };

    // --- DYNAMIC PRICE CALCULATION ---
    const finalPrice = useMemo(() => {
        if (!productData) return 0;
        let base = productData.price;
        const category = productData.category.toLowerCase();

        // 1. Apply Fixed Core Premium (Labels Only)
        // If 3 inch is selected, add 10rs
        if (category === 'label' && selectedCore === 3) {
            base += PRICING_CONFIG.CORE_PREMIUM_AMT;
        }

        // 2. Apply Bulk Discount
        let discount = 0;
        if (category === 'label') {
            discount = PRICING_CONFIG.LABEL_DISCOUNTS[selectedBulk] || 0;
        } else if (category === 'ribbon') {
            discount = PRICING_CONFIG.RIBBON_DISCOUNTS[selectedBulk] || 0;
        }

        return Math.round(base * (1 - discount));
    }, [productData, selectedCore, selectedBulk]);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1024);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const fetchProductData = async () => {
        const item = products.find(item => item._id === id);
        if (item) {
            setProductData(item);
            // Change 'image' to 'images' here
            setMainImage(item.images?.[0] || '');
            setCurrentIndex(0);
        }
    };

    useEffect(() => {
        fetchProductData();
    }, [id, products]);

    const updateQty = (val) => {
        if (val >= 1 && val <= 100) {
            setQty(val);
        } else if (val > 100) {
            showToast("Maximum order limit is 100 units", "error");
        }
    };

    // --- UPDATED: Add to Cart Function ---
    const handleAddToCart = () => {
        if (productData) {
            // Pass both parameters here
            addToCart(productData._id, qty);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.4 } }
    };

    const itemVariants = {
        hidden: { y: 25, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    const slideVariants = {
        enter: (direction) => ({ x: direction > 0 ? 500 : -500, opacity: 0, scale: 0.95 }),
        center: { x: 0, opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
        exit: (direction) => ({ x: direction < 0 ? 500 : -500, opacity: 0, scale: 0.95, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } })
    };

    const [[page, direction], setPage] = useState([0, 0]);

    const paginate = (newDirection) => {
        // Change 'image' to 'images' here
        const newIndex = (currentIndex + newDirection + productData.images.length) % productData.images.length;
        setMainImage(productData.images[newIndex]);
        setCurrentIndex(newIndex);
        setPage([page + newDirection, newDirection]);
    };

    const handleMouseMove = (e) => {
        if (isMobile || !containerRef.current) return;
        const { left, top, width, height } = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;
        setZoomPos({ x, y, show: true });
    };

    if (!productData) return <div className='opacity-0'></div>;

    return (
        <div className='bg-white overflow-hidden h-full w-full mx-auto max-w-[2000px]'>
            <div className='flex flex-col lg:flex-row w-full gap-6 xl:gap-5 p-4 sm:p-8 lg:p-3 xl:p-5'>

                {/* LEFT SIDE: IMAGE GALLERY */}
                <div className='w-full lg:w-1/2'>
                    <div className='flex flex-col w-full'>
                        <div
                            onClick={() => setIsFullScreen(true)}
                            ref={containerRef}
                            onMouseMove={handleMouseMove}
                            onMouseEnter={() => !isMobile && setZoomPos(prev => ({ ...prev, show: true }))}
                            onMouseLeave={() => setZoomPos(prev => ({ ...prev, show: false }))}
                            className={`h-[350px] sm:h-[500px] lg:h-[550px] xl:h-[650px] w-full relative overflow-hidden rounded-2xl sm:rounded-3xl border border-neutral-100 shadow-inner  ${isMobile ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'}`}
                        >
                            <AnimatePresence initial={false} custom={direction} mode="popLayout">
                                <motion.img
                                    key={mainImage}
                                    custom={direction}
                                    variants={slideVariants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    drag={isMobile ? "x" : false}
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={1}
                                    onDragEnd={(e, { offset }) => {
                                        if (!isMobile) return;
                                        const swipe = Math.abs(offset.x) > 50;
                                        if (swipe && offset.x > 0) paginate(-1);
                                        else if (swipe && offset.x < 0) paginate(1);
                                    }}
                                    className='w-full h-full object-contain p-6 sm:p-10 select-none'
                                    src={`${backendUrl}/uploads/${mainImage}`}
                                    alt="Product View"
                                />
                            </AnimatePresence>

                            {zoomPos.show && !isMobile && (
                                <div
                                    className='hidden lg:block absolute inset-0 pointer-events-none'
                                    style={{
                                        backgroundImage: `url("${backendUrl}/uploads/${mainImage}")`,
                                        backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                                        backgroundSize: '160%',
                                        backgroundRepeat: 'no-repeat'
                                    }}
                                />
                            )}
                        </div>

                        {/* Thumbnails */}
                        <div className='flex h-40 p-3 justify-start sm:flex-nowrap flex-wrap sm:justify-center items-center gap-3 sm:gap-6 w-full overflow-x-auto pb-2 sm:pb-0 scrollbar-hide mt-4'>
                            {/* Change 'image.map' to 'images.map' here */}
                            {productData.images && productData.images.map((item, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -5 }}
                                    whileTap={{ scale: 0.92 }}
                                    onClick={() => {
                                        const dir = index > currentIndex ? 1 : -1;
                                        setMainImage(item);
                                        setCurrentIndex(index);
                                        setPage([page + dir, dir]);
                                    }}
                                    className="relative group cursor-pointer"
                                >
                                    <AnimatePresence>
                                        {mainImage === item && (
                                            <motion.div
                                                layoutId="premium-ring"
                                                className="absolute -inset-1.5 sm:-inset-2 bg-blue-500/5 rounded-xl sm:rounded-2xl border border-blue-500"
                                            />
                                        )}
                                    </AnimatePresence>
                                    <div className={`w-16 h-16 sm:w-20 sm:h-20 xl:w-24 xl:h-24 rounded-xl sm:rounded-2xl overflow-hidden border-2 transition-all duration-500 ${mainImage === item ? 'border-blue-500' : 'border-transparent bg-neutral-100'}`}>
                                        <img className='w-full h-full object-cover' src={`${backendUrl}/uploads/${item}`} alt="" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE: PREMIUM INFO TEXT */}
                <motion.div
                    className='w-full lg:w-1/2 xl:w-[45%] flex flex-col pt-2 lg:pt-0'
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants} className="flex justify-between items-start">
                        <div>
                            <h1 className='text-xs sm:text-sm font-bold text-blue tracking-[0.3em] uppercase opacity-70'>
                                {productData.category}
                            </h1>
                            <h1 className='text-3xl sm:text-4xl md:text-4xl xl:text-5xl 2xl:text-5xl mt-2 font-semibold text-neutral-800 tracking-tight leading-tight'>
                                {productData.name}
                            </h1>
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className='mt-4 sm:mt-6 flex items-center gap-4'>
                        <div className='flex flex-col'>
                            <span className='text-neutral-400 line-through text-base sm:text-xl font-light'>₹{Math.round(finalPrice * 1.25)}</span>
                            <h1 className='text-4xl sm:text-5xl font-bold text-neutral-900 tracking-tighter'>₹{finalPrice}</h1>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className='bg-emerald-100 text-emerald-700 text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full uppercase w-fit'>Save 25%</span>
                            <span className="text-[10px] font-bold text-neutral-400 uppercase italic">Excl. tax</span>
                        </div>
                    </motion.div>

                    {/* --- DYNAMIC CONFIGURATIONS --- */}

                    {/* 1. Core Size Selection (Fixed 10rs logic) */}
                    {productData.category.toLowerCase() === 'label' && (
                        <motion.div variants={itemVariants} className="mt-8">
                            <div className="flex justify-between items-center mb-4">
                                <p className='text-xs sm:text-sm text-neutral-500 font-bold uppercase tracking-widest'>Core Size</p>
                                <span className="sm:text-[14px] text-sm font-bold text-blue uppercase">Selected: {selectedCore}" Inch</span>
                            </div>
                            <div className="flex gap-3">
                                {[1, 3].map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedCore(size)}
                                        className={`flex-1 py-3 rounded-xl text-xs font-black cursor-pointer uppercase tracking-widest border transition-all ${selectedCore === size ? 'bg-neutral-900 border-neutral-900 text-white shadow-lg' : 'bg-white border-neutral-100 text-neutral-500 hover:border-neutral-900'}`}
                                    >
                                        {size}" Inch {size === 3 && '(+₹10)'}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* 2. Bulk Roll Selection */}
                    {(productData.category.toLowerCase() === 'label' || productData.category.toLowerCase() === 'ribbon') && (
                        <motion.div variants={itemVariants} className="mt-8  bg-neutral-50 p-3 sm:rounded-[2rem] rounded-md border border-neutral-200">
                            <div className="flex justify-between items-center mb-4">
                                <p className='text-xs sm:text-sm text-neutral-900 font-black uppercase tracking-widest'>For Bulk Order</p>
                                <span className="bg-blue/10 text-blue text-[10px] font-bold px-2 py-1 rounded-md uppercase">Best Discount</span>
                            </div>
                            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                                {(productData.category.toLowerCase() === 'label' ? [1, 3, 10, 20, 50, 100] : [1, 3, 10, 20, 50]).map((count) => {
                                    const discount = productData.category.toLowerCase() === 'label'
                                        ? PRICING_CONFIG.LABEL_DISCOUNTS[count]
                                        : PRICING_CONFIG.RIBBON_DISCOUNTS[count];

                                    return (
                                        <button
                                            key={count}
                                            onClick={() => {
                                                setSelectedBulk(count);
                                                updateQty(count);
                                            }}
                                            className={`flex cursor-pointer flex-col items-center justify-center sm:py-3 p-2 rounded-2xl border transition-all ${selectedBulk === count ? 'bg-blue border-blue text-white shadow-md' : 'bg-white border-neutral-200 text-neutral-500 hover:border-blue'}`}
                                        >
                                            <span className="sm:text-xl text-md font-black">{count}</span>
                                            {discount > 0 && <span className={`sm:text-md text-sm  font-bold ${selectedBulk === count ? ' text-green-400 ' : 'text-green-700'}`}>-{Math.round(discount * 100)}%</span>}
                                        </button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}

                    <motion.div variants={itemVariants} className='flex flex-col mt-8'>
                        <p className='text-xs sm:text-sm text-neutral-400 font-bold uppercase tracking-widest'>Description</p>
                        <div className='max-w-2xl mt-3 text-neutral-500 font-normal leading-relaxed text-base sm:text-lg'>
                            <p ref={descriptionRef} className={`${expanded ? '' : 'line-clamp-2'} transition-all duration-300`}>
                                {productData.description}
                            </p>
                            {(isClamped || expanded) && (
                                <button
                                    onClick={() => setExpanded(!expanded)}
                                    className="mt-2 cursor-pointer text-blue font-bold text-xs sm:text-sm hover:text-dark uppercase tracking-tighter"
                                >
                                    {expanded ? 'Show Less —' : 'Read More +'}
                                </button>
                            )}
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className='mt-8 sm:mt-10'>
                        <p className='text-xs sm:text-sm text-neutral-400 font-bold uppercase tracking-widest mb-3 sm:mb-4'>Quantity</p>
                        <div className='flex items-center w-fit bg-neutral-50 border border-neutral-200 p-1 rounded-2xl shadow-sm'>
                            <motion.button
                                whileTap={{ scale: 0.8 }}
                                onClick={() => updateQty(qty - 1)}
                                className='w-10 h-10 sm:w-12 sm:h-12 cursor-pointer flex justify-center items-center text-xl font-light hover:bg-white hover:shadow-sm rounded-xl transition-all'
                            >
                                —
                            </motion.button>
                            <span className='w-12 sm:w-16 text-center font-bold text-lg sm:text-xl text-neutral-800 select-none'>{qty}</span>
                            <motion.button
                                whileTap={{ scale: 0.8 }}
                                onClick={() => updateQty(qty + 1)}
                                className='w-10 h-10 sm:w-12 sm:h-12 cursor-pointer flex justify-center items-center text-xl font-light hover:bg-white hover:shadow-sm rounded-xl transition-all text-blue'
                            >
                                +
                            </motion.button>
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className='mt-10 sm:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4'>
                        <motion.button
                            onClick={() => showToast("Redirecting to checkout...", "success")}
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className='w-full sm:flex-1 py-4 sm:py-5 rounded-2xl bg-neutral-900 text-white text-xs sm:text-sm font-bold uppercase tracking-[0.2em] shadow-xl shadow-neutral-200 transition-all cursor-pointer'
                        >
                            Buy now
                        </motion.button>
                        <motion.button
                            onClick={handleAddToCart}
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className='w-full sm:flex-1 py-4 sm:py-5 rounded-2xl bg-blue text-white text-xs sm:text-sm font-bold uppercase tracking-[0.2em] shadow-xl shadow-blue-500/20 hover:brightness-110 transition-all cursor-pointer'
                        >
                            Add to cart
                        </motion.button>
                    </motion.div>

                    {/* Industrial Trust Badges */}
                    <motion.div variants={itemVariants} className="mt-8 flex items-center gap-6 border-t border-neutral-100 pt-8">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue/10 flex items-center justify-center text-blue text-xs font-black">✓</div>
                            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Quality Tested</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue/10 flex items-center justify-center text-blue text-xs font-black">⚡</div>
                            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Fast Delivery</span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* LIGHTBOX... (rest of your components) */}
            <AnimatePresence>
                {isFullScreen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-white/75 backdrop-blur-sm flex items-center justify-center p-5"
                    >
                        <button
                            onClick={() => setIsFullScreen(false)}
                            className="absolute top-5 right-5 text-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer text-4xl font-light"
                        >
                            ✕
                        </button>
                        <motion.img
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="max-w-full max-h-full object-contain shadow-2xl rounded-3xl"
                            src={`${backendUrl}/uploads/${mainImage}`}
                            alt="Full Screen View"
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <Info productData={productData} />
            <SuggestedSetup currentProduct={productData} />
            <BulkInquiry />
            <RelatedProducts currentProduct={productData} />
        </div>
    );
};

export default Detailpage;