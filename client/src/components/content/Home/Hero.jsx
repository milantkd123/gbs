import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'



import slider_1 from '/assets/images/slider_1.jpg'
import slider_2 from '/assets/images/slider_2.jpg'
import slider_3 from '/assets/images/Slider_3.jpg'
import slider_4 from '/assets/images/Slider_4.jpg'
import mobile_slider_1 from '/assets/images/mobile_slider_1.jpg'
import mobile_slider_2 from '/assets/images/mobile_slider_2.jpg'
import mobile_slider_3 from '/assets/images/mobile_slider_3.jpg'
import mobile_slider_4 from '/assets/images/mobile_slider_4.jpg'

const Hero = () => {
    const [current, setCurrent] = useState(0)
    const [direction, setDirection] = useState(0) // Track swipe direction
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
    const AUTO_DELAY = 6000
    const SWIPE_THRESHOLD = 50

    const slides = [
        {
            image: slider_1,
            mobile: mobile_slider_1,
            tag: "Premium Collections",
            title: "PREMIUM",
            accent: "SOLUTIONS",
            desc: "The new standard in industrial infrastructure. Engineered for speed, built for reliability.",
            link: "/all-products"
        },
        {
            image: slider_2,
            mobile: mobile_slider_2,
            tag: "Print Tech",
            title: "BARCODE",
            accent: "PRECISION",
            desc: "High-density thermal printing for mission-critical barcode operations.",
            link: "/product/printer"
        },
        {
            image: slider_3,
            mobile: mobile_slider_3,
            tag: "Smart Logistics",
            title: "SHIPPING",
            accent: "LABELS",
            desc: "Seamless invoicing and shipping labels designed for high-volume dispatch.",
            link: "/product/label"
        },
        {
            image: slider_4,
            mobile: mobile_slider_4,
            tag: "Safety First",
            title: "PROTECTIVE",
            accent: "MARKING",
            desc: "Durable warning and handling labels that survive the toughest transit routes.",
            link: "/product/label"
        }
    ]

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768)
        window.addEventListener('resize', handleResize)
        const timer = setInterval(() => paginate(1), AUTO_DELAY)
        return () => {
            window.removeEventListener('resize', handleResize)
            clearInterval(timer)
        }
    }, [])

    const paginate = (newDirection) => {
        setDirection(newDirection)
        setCurrent((prev) => (prev + newDirection + slides.length) % slides.length)
    }

    return (
        <section className="relative w-full h-[85vh] sm:h-screen bg-black overflow-hidden touch-none">

            <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                    key={current}
                    // --- CONDITIONAL DRAG: Mobile only ---
                    drag={isMobile ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.1}
                    onDragEnd={(e, { offset }) => {
                        if (offset.x > SWIPE_THRESHOLD) paginate(-1)
                        else if (offset.x < -SWIPE_THRESHOLD) paginate(1)
                    }}
                    // --- FAST SNAPPY TRANSITION ---
                    initial={{ opacity: 0, x: direction > 0 ? 300 : -300 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -300 : 300 }}
                    transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0 cursor-default active:cursor-default"
                >
                    {/* Background */}
                    <motion.div
                        initial={{ scale: 1.05 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 6 }}
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${isMobile ? slides[current].mobile : slides[current].image})` }}
                    />

                    {/* Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-transparent z-10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />

                    {/* Content Area */}
                    <div className="relative z-20 h-full flex flex-col justify-center px-6 sm:px-16 lg:px-32 select-none pointer-events-none">
                        <div className="max-w-4xl space-y-4 sm:space-y-6">

                            <motion.div className="flex items-center gap-3">
                                <span className="h-[1px] w-8 bg-blue" />
                                <span className="text-blue text-[10px] sm:text-xs font-black uppercase tracking-[0.4em]">
                                    {slides[current].tag}
                                </span>
                            </motion.div>

                            <div className="space-y-0">
                                <h1 className="text-white text-5xl sm:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] uppercase">
                                    {slides[current].title}
                                </h1>
                                <h1 className="text-blue text-5xl sm:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] uppercase italic">
                                    {slides[current].accent}
                                </h1>
                            </div>

                            <p className="text-neutral-400 text-sm sm:text-xl font-medium max-w-sm sm:max-w-lg leading-relaxed">
                                {slides[current].desc}
                            </p>

                            <div className="pt-4 sm:pt-6 pointer-events-auto">
                                <Link
                                    to={slides[current].link}
                                    className="group relative inline-flex items-center gap-6 px-8 sm:px-10 py-3 sm:py-4 bg-white text-black font-black uppercase tracking-[0.2em] text-[10px] overflow-hidden"
                                >
                                    <span className="relative z-10 group-hover:text-white transition-colors duration-500">Shop Now</span>
                                    <div className="absolute inset-0 bg-blue translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* --- SIDEBAR: Desktop only (sm:flex) --- */}
            <div className="absolute right-4 sm:right-12 top-1/2 -translate-y-1/2 z-10 hidden sm:flex flex-col gap-6">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className="group flex items-center justify-end gap-4 text-right cursor-pointer"
                    >
                        <span className={`text-[9px] font-black uppercase tracking-widest transition-all duration-300 ${current === idx ? 'text-white translate-x-0' : 'text-neutral-600 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0'}`}>
                            {_.tag}
                        </span>
                        <div className={`h-12 w-[2px] transition-all duration-500 ${current === idx ? 'bg-blue scale-y-125' : 'bg-neutral-800'}`} />
                    </button>
                ))}
            </div>

            {/* --- RESPONSIVE MARQUEE --- */}
            {/* --- FIXED PREMIUM BOTTOM MARQUEE --- */}
            <div className="absolute bottom-0 w-full h-10 sm:h-14 bg-neutral-950/80 backdrop-blur-xl border-t border-white/10 z-10 flex items-center overflow-hidden">

                {/* Refined Edge Mask: Only fades the very edges (15%) so the middle is crystal clear */}
                <div className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-r from-neutral-950 via-transparent via-15% to-transparent to-85% via-neutral-950/0 to-neutral-950" />

                <motion.div
                    className="flex items-center gap-12 sm:gap-24 whitespace-nowrap px-10"
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
                >
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-12 sm:gap-24">
                            {/* Item 1 */}
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_#3b82f6]" />
                                <span className="text-[10px] sm:text-xs font-bold text-white uppercase tracking-[0.15em] sm:tracking-[0.3em]">
                                    Global Logistics Ready
                                </span>
                            </div>

                            {/* Item 2 - The Accent Color */}
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 bg-white rounded-full" />
                                <span className="text-[10px] sm:text-xs font-black text-blue-400 uppercase tracking-[0.15em] sm:tracking-[0.3em]">
                                    Precision Verified
                                </span>
                            </div>

                            {/* Item 3 */}
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_#3b82f6]" />
                                <span className="text-[10px] sm:text-xs font-bold text-white uppercase tracking-[0.15em] sm:tracking-[0.3em]">
                                    Industrial Grade Stock
                                </span>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

export default Hero;