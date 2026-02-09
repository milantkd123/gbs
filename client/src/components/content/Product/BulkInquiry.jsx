import React from 'react'
import { motion } from 'framer-motion'

const BulkInquiry = () => {
    return (
        <div>
            <section className="pb-20 px-1 sm:px-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-[2000px] mx-auto bg-neutral-900 sm:rounded-3xl rounded-xl p-10 sm:p-20 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative"
                >
                    {/* Decorative Background Element */}
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-blue/10 blur-[120px] pointer-events-none" />

                    <div className="relative z-10 max-w-2xl">
                        <span className="text-blue text-xs font-black uppercase tracking-[0.4em]">B2B Solutions</span>
                        <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase mt-4 leading-none">
                            Ordering in <span className="text-neutral-500">Bulk?</span>
                        </h2>
                        <p className="text-neutral-400 mt-6 text-lg font-medium">
                            We provide specialized pricing and priority logistics for wholesale orders, manufacturing units, and logistics partners.
                        </p>
                    </div>

                    <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">

                        <a href="https://wa.me/919978969978?text=Hello! I am interested in a bulk inquiry for the [Product Name]. Could you please share the wholesale price list and availability for a quantity of approximately [Quantity]? Looking forward to your response."
                            className='px-10 py-5 bg-blue text-white font-black uppercase tracking-widest text-[11px] sm:rounded-full rounded-2xl hover:bg-white hover:text-black transition-all duration-500'>Get Custom Quote</a>

                    </div>
                </motion.div>
            </section>
        </div>
    )
}

export default BulkInquiry