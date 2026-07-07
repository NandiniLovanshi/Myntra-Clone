import { Link } from "react-router-dom";
import { FaTimes } from "react-icons/fa";

function Signup() {
  return (
    <div className="min-h-screen bg-gray-100 pt-24 flex justify-center items-center px-4 relative">

      {/* Close Button */}
      <Link
        to="/"
        className="absolute top-6 right-6 text-2xl text-gray-600 hover:text-pink-600 transition"
      >
        <FaTimes />
      </Link>

      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 sm:p-8">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-2">
          Sign Up
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Create your account to start shopping.
        </p>

        {/* Full Name */}
        <input
          type="text"
          placeholder="Enter your full name"
          className="w-full border border-gray-300 rounded-md px-4 py-3 mb-4 outline-none focus:border-pink-500"
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full border border-gray-300 rounded-md px-4 py-3 mb-4 outline-none focus:border-pink-500"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Create a password"
          className="w-full border border-gray-300 rounded-md px-4 py-3 mb-6 outline-none focus:border-pink-500"
        />

        {/* Signup Button */}
        <button className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-md font-semibold transition">
          Create Account
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 border-t"></div>
          <span className="px-3 text-gray-400 text-sm">OR</span>
          <div className="flex-1 border-t"></div>
        </div>

        {/* Google Button */}
        <button className="w-full border border-gray-300 py-3 rounded-md hover:bg-gray-100 transition">
          Continue with Google
        </button>

        {/* Login Link */}
        <p className="text-center mt-6 text-gray-600 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-pink-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;