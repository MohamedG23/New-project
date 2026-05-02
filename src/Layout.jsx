import { NavLink, Outlet } from "react-router-dom";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { GoPerson } from "react-icons/go";
import Footer from "./Footer";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { IoMdMenu } from "react-icons/io";


export default function Layout() {
    const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex justify-center">
      <div className="container py-3">
        <div className="flex items-center justify-between gap-3 pb-2 mb-4 border-b-1 border-black">
          <img src="Logo.png" alt="img" />

          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input type="search" required placeholder="Search" />
          </label>

          <div className="hidden md:flex gap-5">
             <NavLink to="/" className={({ isActive }) => `hover:text-black  transition-colors ${isActive ? 'active-link text-gray-600  ' : ''}`} >Home</NavLink>
             <NavLink to="/about" className={({ isActive }) => `hover:text-black  transition-colors ${isActive ? 'active-link text-gray-600  ' : ''}`} >About</NavLink>
             <NavLink to="/contact" className={({ isActive }) => `hover:text-black  transition-colors ${isActive ? 'active-link text-gray-600  ' : ''}`} >Contact US</NavLink>
             <NavLink to="/blog" className={({ isActive }) => `hover:text-black  transition-colors ${isActive ? 'active-link text-gray-600  ' : ''}`} >Blog</NavLink>

          </div>

          <div className="flex gap-5">
            <FaRegHeart className="text-2xl" />
            <MdOutlineShoppingCart className="text-2xl" />
            <GoPerson className="text-2xl" />

          </div>

          <div className="flex md:hidden relative">
      {/* زر لفتح القائمة */}
      <button 
        onClick={() => setIsOpen(true)}
        className=" text-black "
      >
                    <IoMdMenu className='text-scolor hover:text-white text-4xl' />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* الخلفية المظلمة (Overlay) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/100 z-40"
            />

            {/* القائمة الجانبية (Sidebar) */}
            <motion.div
              initial={{ x: "-100%" }} // تبدأ من خارج الشاشة يساراً
              animate={{ x: 0 }}       // تدخل للشاشة
              exit={{ x: "-100%" }}    // تخرج عند الإغلاق
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-64 bg-mycolor shadow-xl z-50 p-6"
            >
              <button onClick={() => setIsOpen(false)} className="mb-8 text-red-500">
                Close ✕
              </button>
              
              <nav className="flex flex-col gap-4 text-white">
                <a href="/" className="text-lg hover:text-blue-600">Home</a>
                <a href="/about" className="text-lg hover:text-blue-600">About</a>
                <a href="/contact" className="text-lg hover:text-blue-600">Contact US</a>
                <a href="/blog" className="text-lg hover:text-blue-600">Blog</a>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
          </div>
        </div>

        <div className="min-h-[200px]">
          <Outlet/>
        </div>

        <Footer/>
      </div>
    </div>
  );
}
