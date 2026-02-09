import React, { useContext, useState } from 'react'
import { NavLink } from 'react-router-dom'
import double_right from '/assets/svg/double_right.svg'
import dashboard from '/assets/svg/dashboard.svg'
import users from '/assets/svg/users.svg'
import box from '/assets/svg/box.svg'
import shopping_cart from '/assets/svg/shopping_cart.svg'
import chat from '/assets/svg/chat.svg'
import logout from '/assets/svg/logout.svg'
import { ShopContext } from '../../context/ShopContext'

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
    const { logout } = useContext(ShopContext);

    return (
        <div
            className={`select-none z-50 xl:h-204 lg:h-164 md:h-194 md:rounded-md bg-blue transition-all duration-500 ${sidebarOpen ? 'translate-x-0' : '-translate-x-74 relative'
                }`}
        >
            <div className='flex justify-between items-center p-3'>
                <h1 className='lg:text-2xl md:text-lg text-sky'>Admin Tools</h1>
                <img
                    onClick={() => setSidebarOpen(prev => !prev)}
                    className={`xl:h-10 h-8 cursor-pointer transition-all duration-500 ${sidebarOpen
                        ? 'rounded-sm bg-sky rotate-180'
                        : 'absolute top-3 bg-blue xl:-right-62 md:-right-70 '
                        }`}
                    src={double_right}
                    alt=''
                />
            </div>
            <div className='mt-10 flex flex-col gap-2 h-100'>
                <NavLink to="/">
                    {({ isActive }) => (
                        <div
                            className={`ml-3  group h-15 flex items-center gap-3 rounded-l-full cursor-pointer px-5 transition-colors
        ${isActive ? "bg-sky text-blue" : "bg-blue text-sky "}`}
                        >
                            <img
                                className="h-6 transition-transform duration-200 group-hover:scale-110"
                                src={dashboard || ""}
                                alt=""
                            />
                            <h1 className="text-xl">Dashboard</h1>
                        </div>
                    )}
                </NavLink>
                <NavLink to="/products">
                    {({ isActive }) => (
                        <div
                            className={`ml-3  group h-15 flex items-center gap-3 rounded-l-full cursor-pointer px-5 transition-colors
        ${isActive ? "bg-sky text-blue" : "bg-blue text-sky "}`}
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
                            className={`ml-3  group h-15 flex items-center gap-3 rounded-l-full cursor-pointer px-5 transition-colors
        ${isActive ? "bg-sky text-blue" : "bg-blue text-sky "}`}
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
                            className={`ml-3  group h-15 flex items-center gap-3 rounded-l-full cursor-pointer px-5 transition-colors
        ${isActive ? "bg-sky text-blue" : "bg-blue text-sky "}`}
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
                            className={`ml-3  group h-15 flex items-center gap-3 rounded-l-full cursor-pointer px-5 transition-colors
        ${isActive ? "bg-sky text-blue" : "bg-blue text-sky "}`}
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
            <div className='absolute 2xl:bottom-5 xl:bottom-40 lg:bottom-3 md:bottom-30 h-15 p-3 flex justify-center items-center w-full'>
                <button onClick={logout} className='flex items-center justify-between py-2 rounded-xl bg-sky text-blue px-3 text-xl cursor-pointer hover:bg-red-50 w-full backdrop-blur-sm'>Logout<img className='h-6' src={logout} alt="" /></button>
            </div>
        </div>
    )
}

export default Sidebar
