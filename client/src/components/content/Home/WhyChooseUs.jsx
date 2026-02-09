import React from 'react';
import { motion } from 'framer-motion';

const WhyChooseUs = () => {
    const reasons = [
        {
            title: "Expert Support",
            desc: "Stuck with a printing error? We provide instant help via Video Call or AnyDesk to solve your problems live.",
            tag: "Service"
        },
        {
            title: "Premium Quality",
            desc: "We only supply tested, high-quality labels and ribbons that won't damage your printer's head.",
            tag: "Quality"
        },
        {
            title: "Fast Delivery",
            desc: "Located in Valsad Pardi, we ensure quick dispatch and local support for all industrial areas nearby.",
            tag: "Location"
        },
        {
            title: "Right Advice",
            desc: "Not sure which ribbon or label to use? We guide you to the right product for your specific needs.",
            tag: "Expertise"
        }
    ];

    return (
        <section className="pb-24 bg-white px-6 sm:px-10 lg:px-20">
            <div className="max-w-[2000px] mx-auto">

                {/* --- HEADING (Your Style) --- */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-neutral-900 tracking-tighter uppercase leading-none">
                        Why <span className="text-neutral-400">Choose Us</span>
                    </h2>
                    <div className="sm:h-1.5 h-1 w-20 bg-blue mt-4 rounded-full" />
                </motion.div>

                {/* --- REASONS GRID --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {reasons.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="group"
                        >
                            <span className="sm:text-xs text-[10px] font-black text-blue uppercase tracking-[0.3em] mb-4 block">
                                {item.tag}
                            </span>
                            <div className="h-[2px] w-8 bg-neutral-100 group-hover:w-full group-hover:bg-blue transition-all duration-500 mb-6" />
                            <h3 className="text-2xl font-black text-neutral-900 uppercase tracking-tighter mb-3">
                                {item.title}
                            </h3>
                            <p className="sm:text-md text-sm text-neutral-500 font-medium leading-relaxed tracking-wide">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default WhyChooseUs