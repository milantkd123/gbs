import React, { useState } from 'react'
import bell from '/assets/svg/bell.svg'
import bar from '/assets/svg/bar.svg'
import dashboard from '/assets/svg/dashboard.svg'
import users from '/assets/svg/users.svg'
import box from '/assets/svg/box.svg'
import shopping_cart from '/assets/svg/shopping_cart.svg'
import chat from '/assets/svg/chat.svg'
import logout from '/assets/svg/logout.svg'
import shopping_bag from '/assets/svg/shopping_bag.svg'
import double_tick from '/assets/svg/double_tick.svg'
import close from '/assets/svg/close.svg'
import main_logo from '/assets/images/main_logo.png'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from "framer-motion"


const Navbar = () => {

    const [sidebaropen, setSidebaropen] = useState(false)

    return (
        <div className='md:p-2 bg-sky fixed select-none top-0 z-50 w-full'>
            <div className='py-2 px-5 h-20 w-full md:rounded-md bg-blue flex justify-between items-center'>
                <NavLink to={'/'}>
                    <div className='flex items-center gap-2 cursor-pointer'>
                        <img className='md:h-15 h-10 rounded-md' src={main_logo} alt="" />
                        <h1 className='text-sky md:text-2xl text-xl'>Admin Panel</h1>
                    </div>
                </NavLink>
                <div className='flex gap-5 items-center'>

                    <div
                        onClick={() => setSidebaropen(true)}
                        className='block md:hidden'>
                        <img className='h-8 rounded-xs bg-sky p-1' src={bar} alt="" />
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {sidebaropen && (
                    <>
                        <div className='flex'>

                            {/* Overlay */}
                            <motion.div
                                className="fixed inset-0 backdrop-blur-xs  z-20"
                                onClick={() => setSidebaropen(false)}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            />

                            {/* Notification Panel */}
                            <motion.div
                                className="fixed top-0 right-0 h-screen sm:w-100 w-80 p-5 bg-white/10 backdrop-blur-lg z-50 shadow-lg"
                                initial={{ x: "100%" }}
                                animate={{ x: 0 }}
                                exit={{ x: "100%" }}
                                transition={{ type: "tween", duration: 0.3 }}
                            >
                                <div className='flex justify-between items-center '>
                                    <h1 className='text-2xl text-sky'>Admin Tools</h1>
                                    <img onClick={() => setSidebaropen(false)} className='h-7 p-1 bg-white rounded-md cursor-pointer' src={close} alt="" />
                                </div>
                                <div className='mt-10 flex flex-col gap-2 h-100'>
                                    <NavLink to="/">
                                        {({ isActive }) => (
                                            <div
                                                onClick={()=>{setSidebaropen(false)}}
                                                className={`ml-0 group h-15 flex items-center rounded-full gap-3 cursor-pointer px-5 transition-colors
                                    ${isActive ? "bg-blue text-sky" : " text-blue backdrop-blur-3xl"}`}
                                            >
                                                <img
                                                    className="h-6 transition-transform duration-200 group-hover:scale-110"
                                                    src={dashboard}
                                                    alt=""
                                                />
                                                <h1 className="text-xl">Dashboard</h1>
                                            </div>
                                        )}
                                    </NavLink>
                                    <NavLink to="/products">
                                        {({ isActive }) => (
                                            <div
                                            onClick={()=>{setSidebaropen(false)}}
                                                className={`  group h-15 flex items-center gap-3 rounded-full cursor-pointer px-5 transition-colors
                                            ${isActive ? "bg-blue text-sky" : "text-blue backdrop-blur-3xl"}`}
                                            >
                                                <img
                                                    className="h-6 transition-transform duration-200 group-hover:scale-110"
                                                    src={box}
                                                    alt=""
                                                />
                                                <h1 className="text-xl">Products</h1>
                                            </div>
                                        )}
                                    </NavLink>
                                    <NavLink to="/orders">
                                        {({ isActive }) => (
                                            <div
                                            onClick={()=>{setSidebaropen(false)}}
                                                className={`  group h-15 flex items-center gap-3 rounded-full cursor-pointer px-5 transition-colors
                                            ${isActive ? "bg-blue text-sky" : "text-blue backdrop-blur-3xl"}`}
                                            >
                                                <img
                                                    className="h-6 transition-transform duration-200 group-hover:scale-110"
                                                    src={shopping_cart}
                                                    alt=""
                                                />
                                                <h1 className="text-xl">Orders</h1>
                                            </div>
                                        )}
                                    </NavLink>
                                    <NavLink to="/customers">
                                        {({ isActive }) => (
                                            <div
                                            onClick={()=>{setSidebaropen(false)}}
                                                className={`  group h-15 flex items-center gap-3 rounded-full cursor-pointer px-5 transition-colors
                                            ${isActive ? "bg-blue text-sky" : "text-blue backdrop-blur-3xl"}`}
                                            >
                                                <img
                                                    className="h-6 transition-transform duration-200 group-hover:scale-110"
                                                    src={users}
                                                    alt=""
                                                />
                                                <h1 className="text-xl">Customers</h1>
                                            </div>
                                        )}
                                    </NavLink>
                                    <NavLink to="/contact-query">
                                        {({ isActive }) => (
                                            <div
                                            onClick={()=>{setSidebaropen(false)}}
                                                className={`  group h-15 flex items-center gap-3 rounded-full cursor-pointer px-5 transition-colors
                                            ${isActive ? "bg-blue text-sky" : "text-blue backdrop-blur-3xl"}`}
                                            >
                                                <img
                                                    className="h-6 transition-transform duration-200 group-hover:scale-110"
                                                    src={chat}
                                                    alt=""
                                                />
                                                <h1 className="text-xl">Chats</h1>
                                            </div>
                                        )}
                                    </NavLink>
                                </div>

                                <div className='absolute bottom-5 left-0 h-15 p-3 flex justify-center items-center w-full'>
                                    <button className='flex items-center justify-between py-2 rounded-xl bg-red-50 text-blue px-3 text-xl cursor-pointer hover:bg-red-50 w-full backdrop-blur-sm'>Logout<img className='h-6' src={logout} alt="" /></button>
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
        </div>
    )
}

export default Navbar