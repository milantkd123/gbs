import React from 'react';
import main_logo from '/assets/images/tab_logo.png'
import manufacture from '/assets/images/manufacture.jpg'
import { motion } from 'framer-motion';

const Aboutus = () => {
  const whatsappNumber = "9978969978";
  const whatsappMessage = encodeURIComponent("Hello Get Barcode Solutions, I'm interested in your barcode labeling and ribbon products. Could you please provide more details and a price list?");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="bg-white min-h-screen pt-22 md:pt-30 pb-12 px-4 md:px-6 font-gilroy overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-[1400px] mx-auto"
      >

        {/* --- HEADER & LOGO SECTION --- */}
        <motion.section variants={itemVariants} className="text-center mb-12 md:mb-20">
          <div className="flex justify-center mb-6 md:mb-8">
            <motion.img
              whileHover={{ scale: 1.05 }}
              src={main_logo}
              alt="Logo"
              className="h-14 md:h-32 object-contain transition-all duration-500"
            />
          </div>

          <motion.p variants={itemVariants} className="text-blue font-black uppercase tracking-[0.3em] md:tracking-[0.5em] text-[9px] md:text-[10px] mb-3 md:mb-4">
            Established 2021
          </motion.p>

          <motion.h1 variants={itemVariants} className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight md:tracking-widest leading-[1] md:leading-[0.9]">
            <span className='text-red-500'>GET BARCODE</span> <br className="hidden md:block" />
            <span className='text-blue-500 md:ml-0 ml-2'>SOLUTIONS</span>
          </motion.h1>
        </motion.section>

        {/* --- MAIN INDUSTRIAL IMAGE --- */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="w-full h-[250px] sm:h-[400px] md:h-[700px] rounded-[2rem] md:rounded-[5rem] overflow-hidden shadow-2xl mb-16 md:mb-32 bg-neutral-100 border border-neutral-100"
        >
          <img
            src={manufacture}
            alt="Manufacturing"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* --- PHILOSOPHY SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start mb-20 md:mb-40">

          {/* Left Side: Stats (Side-by-side on mobile too) */}
          <motion.div variants={itemVariants} className="lg:col-span-5 space-y-6 md:space-y-8">
            <h2 className="text-3xl md:text-6xl font-black text-neutral-900 uppercase tracking-tighter italic leading-none">
              Beyond <br />
              <span className="text-neutral-400">Expectations.</span>
            </h2>
            <div className="w-16 md:w-20 h-1.5 md:h-2 bg-blue rounded-full" />

            <div className="flex gap-8 md:gap-12 pt-2">
              <div>
                <p className="text-2xl md:text-4xl font-black text-neutral-900 leading-none">50+</p>
                <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mt-2">Products</p>
              </div>
              <div>
                <p className="text-2xl md:text-4xl font-black text-neutral-900 leading-none">100%</p>
                <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mt-2">Quality</p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Description */}
          <motion.div variants={itemVariants} className="lg:col-span-7 space-y-8 lg:pt-4">
            <div className="space-y-6 md:space-y-8 text-neutral-500 text-base md:text-xl leading-relaxed italic font-medium">
              <p className="border-l-4 border-red-500 pl-6 md:pl-8">
                Established as a Sole Proprietorship firm in 2021, <span className="text-neutral-900">“GET BARCODE SOLUTIONS”</span> is a leading manufacturer and trading situated in <span className="text-neutral-900 font-bold">Valsad, Gujarat.</span>
              </p>
              <p className="pl-7 md:pl-9">
                We provide full-service solutions for Barcode Labels (Thermal, Chromo, Polyester) and Ribbons, delivering right solutions on time and on budget.
              </p>
            </div>

            <motion.div whileHover={{ x: 5 }} className="pt-4">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 px-8 md:px-10 py-4 md:py-5 bg-neutral-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-[9px] md:text-[10px] hover:bg-blue transition-all cursor-pointer shadow-xl active:scale-95"
              >
                Connect on WhatsApp
                <span className="text-lg">→</span>
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* --- FOOTER BADGE --- */}
        <motion.div
          variants={itemVariants}
          className="relative p-10 md:p-20 bg-neutral-50 rounded-[2.5rem] md:rounded-[5rem] border border-neutral-100 text-center flex flex-col items-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

          <div className="text-[9px] font-black text-blue uppercase tracking-[0.4em] md:tracking-[0.6em] mb-4 md:mb-6 italic relative z-10">Corporate Presence</div>
          <h3 className="text-xl md:text-5xl font-black text-neutral-900 uppercase tracking-tighter italic relative z-10 leading-tight">
            VALSAD • PARDI <br className="md:hidden" /> • GUJARAT • INDIA
          </h3>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default Aboutus;