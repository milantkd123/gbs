import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import main_logo from '/assets/images/main_logo.jpg'

const Footer = () => {
    const currentYear = new Date().getFullYear();

    // Premium Link Style
    const linkStyle = "text-sm font-bold uppercase tracking-widest text-neutral-400 hover:text-white hover:translate-x-1 transition-all duration-300";

    return (
        <footer className="bg-neutral-900 text-white pt-24 pb-10 border-t border-white/5 px-6 sm:px-10 lg:px-20">
            <div className="max-w-[2000px] mx-auto">
                
                {/* --- MAIN GRID --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    
                    {/* Column 1: Brand & Identity */}
                    <div className="space-y-8">
                        <Link to="/" onClick={() => window.scrollTo(0,0)}>
                            {/* Removed the 'invert' filter so your logo colors show perfectly */}
                            <img src={main_logo} alt="Logo" className="h-16 w-auto object-contain bg-white p-1 rounded-sm" />
                        </Link>
                        <div className="space-y-4">
                            <h2 className="text-2xl font-black tracking-tighter uppercase leading-tight">
                                Industrial <span className="text-neutral-500">Solutions</span>
                            </h2>
                            <p className="text-neutral-500 text-[11px] font-bold uppercase tracking-widest leading-relaxed max-w-xs">
                                Global leaders in thermal transfer technology and high-precision labeling infrastructure.
                            </p>
                        </div>
                    </div>

                    {/* Column 2: Navigation */}
                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue">Main Menu</h4>
                        <ul className="flex flex-col gap-4">
                            <li><NavLink to="/" className={linkStyle}>Home</NavLink></li>
                            <li><NavLink to="/all-products" className={linkStyle}>Shop All</NavLink></li>
                            <li><NavLink to="/about-us" className={linkStyle}>About Us</NavLink></li>
                            <li><NavLink to="/contact" className={linkStyle}>Contact</NavLink></li>
                        </ul>
                    </div>

                    {/* Column 3: Collections (From your Navbar) */}
                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue">Collections</h4>
                        <ul className="flex flex-col gap-4">
                            <li><NavLink to="/product/label" className={linkStyle}>Label Stickers</NavLink></li>
                            <li><NavLink to="/product/ribbon" className={linkStyle}>Thermal Ribbons</NavLink></li>
                            <li><NavLink to="/product/printer" className={linkStyle}>Barcode Printers</NavLink></li>
                            <li><NavLink to="/product/printer-part" className={linkStyle}>Printer Parts</NavLink></li>
                        </ul>
                    </div>

                    {/* Column 4: Reach Us */}
                    <div className="space-y-8">
                        <div className="space-y-6">
                            <div>
                                <p className="text-[9px] font-black text-neutral-600 uppercase tracking-widest">Address</p>
                                <a href='https://www.google.com/maps/dir//GET+BARCODE+SOLUTIONS+LABELS+STICKER+RIBBONS+PRINTERS,+GF-15,+Sanskruti+Avenue,+Nr.+Canara+Bank,+NH+48,+Killa-pardi,+Gujarat+396125/@20.5785557,72.9578672,8435m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x3be0c5ea4a1ac663:0x8a7d9a46119afadf!2m2!1d72.9535237!2d20.5193591?entry=ttu&g_ep=EgoyMDI2MDEyOC4wIKXMDSoASAFQAw%3D%3D' className="text-sm flex flex-col font-bold text-neutral-400 uppercase mt-1">GF-15, Sanskruti Avenue, Nr. Canara Bank, NH 48, Killa-pardi, Gujarat 396125</a>
                            </div>
                            <div>
                                <p className="text-[9px] font-black text-neutral-600 uppercase tracking-widest">Connect</p>
                                <a href={`tel:+91 9978 96 9978`} className="text-sm font-bold text-neutral-400 uppercase mt-1">+91 99789 69978</a>
                                <br />
                                <a href={`mailto:getbarcodesolutions@gmail.com`} className="text-sm font-bold text-neutral-400 uppercase mt-1">getbarcodesolutions@gmail.com</a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- BOTTOM LEGAL BAR --- */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
                        <p className="text-[10px] font-black text-neutral-600 tracking-widest uppercase">
                            © {currentYear} GET BARCODE SOLUTIONS.
                        </p>
                        <div className="flex gap-6">
                            <Link to={'/privacy'} className="text-[9px] font-black text-neutral-700 hover:text-white transition-colors uppercase">Privacy</Link>
                            <Link to={'/privacy'} className="text-[9px] font-black text-neutral-700 hover:text-white transition-colors uppercase">Terms</Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="h-1.5 w-1.5 bg-blue rounded-full animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                        <span className="text-[9px] font-black text-neutral-500 uppercase tracking-[0.3em]">Precision Verified System</span>
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Spacing (To clear your mobile sticky nav) */}
            <div className="h-20 md:hidden" />
        </footer>
    )
}

export default Footer