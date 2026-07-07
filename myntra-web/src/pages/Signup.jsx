import { Link } from "react-router-dom";
import { FaTimes } from "react-icons/fa";

function Signup() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center relative">

      {/* Close Button */}
      <Link
        to="/"
        className="absolute top-6 right-6 text-2xl hover:text-pink-600"
      >
        <FaTimes />
      </Link>

      <div className="bg-white w-96 p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Sign Up</h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-4"
        />

        <button className="w-full bg-pink-500 text-white py-3 rounded">
          Create Account
        </button>

        <p className="text-center mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-pink-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;