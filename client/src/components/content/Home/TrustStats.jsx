import React, { useEffect, useRef } from 'react';
import { FaCheck } from "react-icons/fa";
import { PiHandshakeBold } from "react-icons/pi";
import { FaComputer } from "react-icons/fa6";
import { motion, useSpring, useTransform, useInView } from 'framer-motion';

const AnimatedNumber = ({ value }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const numeric = parseInt(value.replace(/\D/g, ''));

    const spring = useSpring(0, { stiffness: 45, damping: 20 });
    const display = useTransform(spring, (val) =>
        Math.floor(val).toLocaleString() + (value.includes('+') ? '+' : (value.includes('%') ? '%' : ''))
    );

    useEffect(() => {
        if (isInView) spring.set(numeric);
    }, [isInView, spring, numeric]);

    return <motion.span ref={ref}>{display}</motion.span>;
};

const TrustStats = () => {
    const stats = [
        { num: "275+", label: "Happy Clients", icon: <FaCheck/> },
        { num: "93+", label: "Business Partners", icon: <PiHandshakeBold/> },
        { num: "98%", label: "Live Support", icon: <FaComputer/> }
    ];

    return (
        <section className="py-24 bg-white px-3 sm:px-10">
            <div className="max-w-[1400px] mx-auto">

                {/* --- MINIMAL HEADER --- */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center mb-20 space-y-4"
                >
                    <span className="text-blue text-[10px] font-black uppercase tracking-[0.6em]">Our Growth</span>
                    <h2 className="text-4xl sm:text-6xl font-black text-neutral-900 tracking-tighter uppercase">
                        Reliability <span className="text-neutral-400">In Numbers</span>
                    </h2>
                </motion.div>

                {/* --- MODERN FLEX GRID --- */}
                <div className="flex flex-wrap cursor-pointer justify-center gap-6 lg:gap-10">
                    {stats.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="flex-1 min-w-[280px] max-w-[400px] p-10 bg-neutral-50 rounded-[3rem] border border-neutral-100 flex flex-col items-center justify-center text-center group hover:bg-white hover:shadow-2xl hover:shadow-blue/5 transition-all duration-500"
                        >
                            {/* Visual Detail */}
                            <div className="w-12 h-12 mb-6 rounded-full bg-white border border-neutral-100 flex items-center justify-center text-xl shadow-sm group-hover:border-blue group-hover:bg-blue group-hover:text-white transition-all duration-500">
                               {item.icon}
                            </div>

                            {/* Large Counter */}
                            <div className="text-6xl sm:text-7xl font-black text-neutral-900 tracking-tighter italic leading-none mb-4">
                                <AnimatedNumber value={item.num} />
                            </div>

                            {/* Label */}
                            <div className="space-y-2">
                                <h3 className="text-xs font-black text-neutral-400 uppercase tracking-[0.3em] group-hover:text-blue transition-colors">
                                    {item.label}
                                </h3>
                                {/* Small Accent Line */}
                                <div className="h-1 w-6 bg-neutral-200 mx-auto rounded-full group-hover:w-12 group-hover:bg-blue transition-all duration-500" />
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default TrustStats;