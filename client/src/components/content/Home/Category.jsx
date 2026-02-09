import React, { useRef } from "react"
import { NavLink } from "react-router-dom"
import { motion, useMotionValue, useAnimationFrame } from "framer-motion"
import printerpart_category from "/assets/images/printerpart_category.png"
import label_category from "/assets/images/label_category.png"
import ribbon_category from "/assets/images/ribbon_category.png"
import printer_category from "/assets/images/printer_category.png"

const categories = [
    { image: printer_category, title: "Label Printer", link: "/product/printer" },
    { image: label_category, title: "Label Sticker", link: "/product/label" },
    { image: ribbon_category, title: "Thermal Ribbon", link: "/product/ribbon" },
    { image: printerpart_category, title: "Printer Parts", link: "/product/printer-part" }
]

/* ===========================
    PREMIUM CATEGORY CARD
=========================== */
const CategoryCard = ({ image, title, link }) => {
    return (
        <NavLink
            to={link}
            className="flex-shrink-0 flex flex-col items-center group"
        >
            {/* Image Container with Premium Border */}
            <div className="
                w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 lg:w-60 lg:h-60 2xl:w-72 2xl:h-72
                rounded-full overflow-hidden border-[1px] border-neutral-200 p-2 sm:p-4
                bg-white transition-all duration-500 group-hover:border-blue group-hover:shadow-[0_0_30px_rgba(30,64,175,0.1)]
            ">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover rounded-full transition-transform duration-700 ease-in-out group-hover:scale-110"
                />
            </div>

            {/* Title - Bold & Industrial */}
            <h1 className="
                mt-6 text-center font-black uppercase tracking-tighter
                text-sm sm:text-base md:text-lg lg:text-2xl text-neutral-800
                group-hover:text-blue transition-colors duration-300
            ">
                {title}
            </h1>
        </NavLink>
    )
}

/* ===========================
    MAIN COMPONENT
=========================== */
const Category = () => {
    const containerRef = useRef(null)
    const x = useMotionValue(0)
    const isDragging = useRef(false)
    const infiniteCategories = Array(20).fill(categories).flat()

    const SPEED = 0.4 // Slightly faster for a smoother feel

    useAnimationFrame(() => {
        if (isDragging.current || !containerRef.current) return

        const width = containerRef.current.scrollWidth / 3
        let nextX = x.get() - SPEED

        if (nextX <= -width * 2) nextX += width

        x.set(nextX)
    })

    return (
        <section className="bg-white overflow-hidden">
            {/* --- PREMIUM HEADING (Matches BestSelling) --- */}
            <div className="pt-24 pb-12 px-1 sm:px-10 max-w-[2000px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-2"
                >
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-neutral-900 tracking-tighter uppercase leading-none">
                        Our <span className="text-neutral-400">Category</span>
                    </h1>
                    <div className="sm:h-1.5 h-1 w-20 bg-blue mt-4 rounded-full" />
                </motion.div>
            </div>

            {/* --- DESKTOP GRID (Staggered Entry) --- */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="hidden lg:flex justify-center xl:gap-16 gap-8 w-full py-16 px-10"
            >
                {categories.map((item, index) => (
                    <CategoryCard key={index} {...item} />
                ))}
            </motion.div>

            {/* --- MOBILE + TABLET SLIDER --- */}
            <div className="lg:hidden overflow-hidden py-10">
                <motion.div
                    ref={containerRef}
                    className="flex gap-10 px-6 cursor-grab active:cursor-grabbing"
                    style={{ x }}
                    drag="x"
                    dragConstraints={{ left: -10000, right: 0 }} // Smooth drag
                    dragElastic={0.1}
                    onDragStart={() => (isDragging.current = true)}
                    onDragEnd={() => (isDragging.current = false)}
                >
                    {infiniteCategories.map((item, index) => (
                        <CategoryCard key={index} {...item} />
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

export default Category;