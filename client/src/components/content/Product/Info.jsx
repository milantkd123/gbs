import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import truck from '/assets/svg/truck.svg';

const Info = ({ productData }) => {
    const [activeTab, setActiveTab] = useState('info');

    if (!productData) return null;

    // 1. Define Category-wise Field Groups
    const getFilteredFields = (category) => {
        const cat = category?.toLowerCase() || '';

        // Sabhi products mein common fields
        const commonFields = [
            { key: 'modelNumber', label: 'Model Number' },
            { key: 'brand', label: 'Brand' },
            { key: 'category', label: 'Category' },
        ];

        // Specific fields based on category
        let specificFields = [];

        if (cat.includes('label')) {
            specificFields = [
                { key: 'paper', label: 'Paper Type' },
                { key: 'size', label: 'Size' },
                { key: 'coreSize', label: 'Core Size' },
                { key: 'rollUps', label: 'Roll Ups' },
                { key: 'labelColor', label: 'Label Color' },
                { key: 'labelShape', label: 'Label Shape' },
                { key: 'labelCorner', label: 'Label Corner' },
                { key: 'labelUsage', label: 'Usage' },
                { key: 'rollWinding', label: 'Roll Winding' },
            ];
        } else if (cat.includes('ribbon')) {
            specificFields = [
                { key: 'size', label: 'Size' },
                { key: 'ribbonColor', label: 'Color' },
                { key: 'ribbonGrade', label: 'Grade' },
                { key: 'coreSize', label: 'Core Size' },
            ];
        } else if (cat.includes('printer') && !cat.includes('part')) {
            specificFields = [
                { key: 'printerType', label: 'Printer Type' },
                { key: 'resolution', label: 'Resolution' },
                { key: 'maxspeed', label: 'Max Speed' },
                { key: 'maxwidth', label: 'Max Width' },
                { key: 'maxlength', label: 'Max Length' },
                { key: 'dimension', label: 'Dimensions' },
                { key: 'weight', label: 'Weight' },
                { key: 'labelcapacity', label: 'Label Roll Capacity' },
                { key: 'ribbon', label: 'Ribbon Support' },
                { key: 'processor', label: 'Processor' },
                { key: 'memory', label: 'Memory' },
                { key: 'interfaces', label: 'Interfaces' },
                { key: 'power', label: 'Power Supply' },
                { key: 'switches', label: 'Switches' },
                { key: 'sensors', label: 'Sensors' },
                { key: 'accessories', label: 'Accessories' },
                { key: 'limitedwarranty', label: 'Warranty' },
            ];
        } else {
            // Default fields for Printer Parts or others
            specificFields = [
                { key: 'weight', label: 'Weight' },
                { key: 'limitedwarranty', label: 'Warranty' },
            ];
        }

        return [...commonFields, ...specificFields];
    };

    const technicalMap = getFilteredFields(productData.category);

    return (
        <div className='w-full max-w-[2000px] mx-auto py-20 px-4 sm:px-10 lg:px-20'>
            <div className='flex flex-col gap-16'>
                
                {/* --- PREMIUM SELECTOR --- */}
                <div className='flex flex-col sm:flex-row items-center justify-between border-b-2 border-neutral-900 pb-6 gap-8'>
                    <h2 className='text-3xl sm:text-5xl font-black tracking-tighter uppercase text-neutral-900'>
                        The <span className='text-blue'>Manual</span>
                    </h2>
                    
                    <div className='flex items-center gap-12'>
                        {['info', 'delivery'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`relative group py-2 text-sm cursor-pointer sm:text-lg font-black uppercase tracking-[0.25em] transition-all duration-300 ${activeTab === tab ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-500'}`}
                            >
                                {tab === 'info' ? 'Information' : 'Delivery '}
                                {activeTab === tab && (
                                    <motion.div 
                                        layoutId="tab-underline"
                                        className="absolute -bottom-[26px] left-0 right-0 h-1.5 bg-blue z-10"
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* --- CONTENT SECTION --- */}
                <div className='min-h-[500px]'>
                    <AnimatePresence mode='wait'>
                        {activeTab === 'info' ? (
                            <motion.div
                                key="engineering"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -30 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-20 gap-y-16'
                            >
                                {technicalMap.map((item, index) => {
                                    const value = productData?.[item.key];
                                    
                                    // Sirf wo fields dikhayega jisme data hai
                                    if (value && value !== "" && value !== "undefined" && value !== null) {
                                        return (
                                            <motion.div 
                                                key={item.key}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: index * 0.05 }}
                                                className='flex flex-col gap-4 border-l-2 border-neutral-100 pl-8 hover:border-blue transition-colors duration-500 group'
                                            >
                                                <span className='text-sm font-black text-neutral-500 uppercase tracking-[0.4em] group-hover:text-neutral-900 transition-colors'>
                                                    {item.label}
                                                </span>
                                                <span className='text-2xl tracking-wider sm:text-4xl font-semibold text-neutral-800 tracking-tighter leading-none'>
                                                    {value}
                                                </span>
                                            </motion.div>
                                        );
                                    }
                                    return null;
                                })}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="logistics"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className='grid grid-cols-1 lg:grid-cols-2 gap-24 items-center'
                            >
                                <div className='space-y-12'>
                                    <h3 className='text-5xl sm:text-7xl font-black text-neutral-900 tracking-tighter leading-none'>
                                        3-5 Day <br /> <span className='text-blue'>Standard.</span>
                                    </h3>
                                    <p className='text-xl sm:text-2xl text-neutral-500 font-medium leading-relaxed max-w-xl'>
                                        Every industrial component is vacuum-sealed and quality-checked before dispatch to ensure zero-defect delivery.
                                    </p>
                                    <div className='flex gap-10 items-center'>
                                        <div className='h-20 w-20 bg-neutral-900 rounded-3xl flex items-center justify-center'>
                                            <img src={truck} className='h-10 w-10 invert' alt="" />
                                        </div>
                                        <span className='text-lg font-black uppercase tracking-widest text-neutral-400'>Verified Logistics</span>
                                    </div>
                                </div>
                                
                                <div className='bg-neutral-50 rounded-[3rem] p-12 border border-neutral-100'>
                                    <div className='space-y-8'>
                                        <div className='flex flex-col gap-2'>
                                            <span className='text-xs font-bold text-neutral-400 uppercase tracking-widest'>Warranty Coverage</span>
                                            <p className='text-xl font-bold'>{productData?.limitedwarranty || "As per policy"}</p>
                                        </div>
                                        <div className='flex flex-col gap-2'>
                                            <span className='text-xs font-bold text-neutral-400 uppercase tracking-widest'>Support</span>
                                            <p className='text-xl font-bold'>Lifetime Technical Guidance</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Info;