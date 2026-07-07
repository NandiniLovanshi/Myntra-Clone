import { Link } from "react-router-dom";
import {
  FaRegUser,
  FaRegHeart,
  FaShoppingBag,
  FaSearch,
} from "react-icons/fa";


function Navbar() {

  return (
    <header className="w-full fixed top-0 left-0 bg-white shadow-sm z-50">

      <div className="max-w-[1400px] mx-auto h-20 flex items-center px-8">

        {/* Logo */}
        <div className="w-20">
          <img
            src="logo.jpg"
            alt="logo"
            className="w-14"
          />
        </div>


        {/* Menu */}
        <nav className="hidden lg:flex items-center gap-10 font-semibold text-[14px] uppercase">

          <span className="cursor-pointer hover:text-pink-600">
            MEN
          </span>

          <span className="cursor-pointer hover:text-pink-600">
            WOMEN
          </span>

          <span className="cursor-pointer hover:text-pink-600">
            KIDS
          </span>

          <span className="cursor-pointer hover:text-pink-600">
            HOME
          </span>

          <span className="cursor-pointer hover:text-pink-600">
            BEAUTY
          </span>

          <span className="cursor-pointer hover:text-pink-600">
            STUDIO
          </span>

        </nav>



        {/* Search */}
        <div className="ml-auto flex items-center bg-gray-100 rounded-md px-4 py-2 w-[450px]">

          <FaSearch className="text-gray-500 mr-3" />

          <input
            type="text"
            placeholder="Search for products, brands and more"
            className="bg-transparent outline-none w-full text-sm"
          />

        </div>



        {/* Icons */}
        <div className="flex items-center gap-7 ml-8 text-xs font-semibold">


          <Link
            to="/login"
            className="flex flex-col items-center hover:text-pink-600"
          >
            <FaRegUser className="text-xl" />
            <span>Profile</span>
          </Link>


          <div className="flex flex-col items-center hover:text-pink-600">
            <FaRegHeart className="text-xl" />
            <span>Wishlist</span>
          </div>


          <div className="flex flex-col items-center hover:text-pink-600">
            <FaShoppingBag className="text-xl" />
            <span>Bag</span>
          </div>


        </div>


      </div>

    </header>
  );
}

export default Navbar;