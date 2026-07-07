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

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
        <div className="max-w-[1400px] mx-auto h-16 lg:h-20 px-3 sm:px-5 lg:px-8 flex items-center justify-between">

          {/* Left */}
          <div className="flex items-center">

            {/* Mobile Menu */}
            <button
              className="lg:hidden text-2xl mr-3"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* Logo */}
            <Link to="/">
              <img
                src="/logo.jpg"
                alt="Logo"
                className="w-10 lg:w-14 cursor-pointer"
              />
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center gap-8 ml-10 font-semibold text-[14px] uppercase">

              <Link to="/men" className="hover:text-pink-600">
                Men
              </Link>

              <Link to="/women" className="hover:text-pink-600">
                Women
              </Link>

              <Link to="/kids" className="hover:text-pink-600">
                Kids
              </Link>

              <Link to="/homepage" className="hover:text-pink-600">
                Home
              </Link>

              <Link to="/beauty" className="hover:text-pink-600">
                Beauty
              </Link>

              <Link to="/studio" className="hover:text-pink-600">
                Studio
              </Link>

            </nav>
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center bg-gray-100 rounded-md px-4 py-2 w-[250px] lg:w-[420px]">

            <FaSearch className="text-gray-500 mr-3" />

            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="bg-transparent outline-none w-full text-sm"
            />

          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4 sm:gap-5 lg:gap-7 text-xs font-semibold">

            <button className="md:hidden">
              <FaSearch className="text-xl" />
            </button>

            <Link
              to="/login"
              className="flex flex-col items-center hover:text-pink-600"
            >
              <FaRegUser className="text-lg lg:text-xl" />
              <span className="hidden sm:block">Profile</span>
            </Link>

            <div className="flex flex-col items-center cursor-pointer hover:text-pink-600">
              <FaRegHeart className="text-lg lg:text-xl" />
              <span className="hidden sm:block">Wishlist</span>
            </div>

            <div className="flex flex-col items-center cursor-pointer hover:text-pink-600">
              <FaShoppingBag className="text-lg lg:text-xl" />
              <span className="hidden sm:block">Bag</span>
            </div>

          </div>

        </div>
      </header>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-2xl z-50 transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } lg:hidden`}
      >

        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-5 border-b">

          <h2 className="text-xl font-bold">
            Menu
          </h2>

          <FaTimes
            className="text-2xl cursor-pointer"
            onClick={closeMenu}
          />

        </div>

        {/* Sidebar Links */}
        <div className="flex flex-col text-lg font-medium">

          <Link
            to="/men"
            onClick={closeMenu}
            className="px-6 py-4 border-b hover:bg-pink-50"
          >
            Men
          </Link>

          <Link
            to="/women"
            onClick={closeMenu}
            className="px-6 py-4 border-b hover:bg-pink-50"
          >
            Women
          </Link>

          <Link
            to="/kids"
            onClick={closeMenu}
            className="px-6 py-4 border-b hover:bg-pink-50"
          >
            Kids
          </Link>

          <Link
            to="/"
            onClick={closeMenu}
            className="px-6 py-4 border-b hover:bg-pink-50"
          >
            Home
          </Link>

          <Link
            to="/beauty"
            onClick={closeMenu}
            className="px-6 py-4 border-b hover:bg-pink-50"
          >
            Beauty
          </Link>

          <Link
            to="/studio"
            onClick={closeMenu}
            className="px-6 py-4 border-b hover:bg-pink-50"
          >
            Studio
          </Link>

        </div>

      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={closeMenu}
        ></div>
      )}
    </>
  );
}

export default Navbar;