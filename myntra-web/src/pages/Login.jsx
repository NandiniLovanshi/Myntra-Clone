import { Link } from "react-router-dom";
import { FaTimes } from "react-icons/fa";

function Login() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center pt-20 md:pt-24 px-4">

      {/* Close Button */}
      <Link
        to="/"
        className="absolute top-5 right-5 text-2xl text-gray-600 hover:text-pink-600 transition"
      >
        <FaTimes />
      </Link>

      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 sm:p-8">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-2">
          Login
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Welcome back! Please login to continue.
        </p>

        {/* Email */}
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full border border-gray-300 rounded-md px-4 py-3 mb-4 outline-none focus:border-pink-500"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Enter your password"
          className="w-full border border-gray-300 rounded-md px-4 py-3 mb-2 outline-none focus:border-pink-500"
        />

        {/* Forgot Password */}
        <div className="text-right mb-6">
          <button className="text-sm text-pink-600 hover:underline">
            Forgot Password?
          </button>
        </div>

        {/* Login Button */}
        <button className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-md font-semibold transition">
          Login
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

        {/* Signup */}
        <p className="text-center mt-6 text-gray-600 text-sm">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-pink-600 font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;