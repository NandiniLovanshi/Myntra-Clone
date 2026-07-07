import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaRegUser,
  FaRegHeart,
  FaShoppingBag,
  FaSearch,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
        <div className="max-w-[1400px] mx-auto h-20 px-4 md:px-6 lg:px-8 flex items-center justify-between">

          {/* Left Section */}
          <div className="flex items-center gap-4">

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* Logo */}
            <img
              src="logo.jpg"
              alt="Logo"
              className="w-10 md:w-12 lg:w-14 cursor-pointer"
            />

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center gap-8 font-semibold text-[14px] uppercase ml-8">
              <span className="cursor-pointer hover:text-pink-600">Men</span>
              <span className="cursor-pointer hover:text-pink-600">Women</span>
              <span className="cursor-pointer hover:text-pink-600">Kids</span>
              <span className="cursor-pointer hover:text-pink-600">Home</span>
              <span className="cursor-pointer hover:text-pink-600">Beauty</span>
              <span className="cursor-pointer hover:text-pink-600">Studio</span>
            </nav>

          </div>

          {/* Search */}
          <div className="hidden md:flex items-center bg-gray-100 rounded-md px-4 py-2 w-[280px] lg:w-[450px]">
            <FaSearch className="text-gray-500 mr-3" />
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4 md:gap-6 lg:gap-7 text-xs font-semibold">

            <Link
              to="/login"
              className="flex flex-col items-center hover:text-pink-600"
            >
              <FaRegUser className="text-lg md:text-xl" />
              <span className="hidden sm:block">Profile</span>
            </Link>

            <div className="flex flex-col items-center hover:text-pink-600 cursor-pointer">
              <FaRegHeart className="text-lg md:text-xl" />
              <span className="hidden sm:block">Wishlist</span>
            </div>

            <div className="flex flex-col items-center hover:text-pink-600 cursor-pointer">
              <FaShoppingBag className="text-lg md:text-xl" />
              <span className="hidden sm:block">Bag</span>
            </div>

          </div>

        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden fixed top-20 left-0 w-full bg-white shadow-lg z-40">

          <div className="flex flex-col p-5 gap-5 font-semibold uppercase">

            <span className="cursor-pointer hover:text-pink-600">Men</span>
            <span className="cursor-pointer hover:text-pink-600">Women</span>
            <span className="cursor-pointer hover:text-pink-600">Kids</span>
            <span className="cursor-pointer hover:text-pink-600">Home</span>
            <span className="cursor-pointer hover:text-pink-600">Beauty</span>
            <span className="cursor-pointer hover:text-pink-600">Studio</span>

            {/* Mobile Search */}
            <div className="flex items-center bg-gray-100 rounded-md px-3 py-2 mt-2">
              <FaSearch className="text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search products..."
                className="bg-transparent outline-none w-full text-sm"
              />
            </div>

          </div>

        </div>
      )}
    </>
  );
}

export default Navbar;