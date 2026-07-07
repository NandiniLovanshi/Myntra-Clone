import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-100 mt-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Online Shopping */}
        <div>
          <h3 className="font-bold text-sm mb-5 uppercase">
            Online Shopping
          </h3>

          <ul className="space-y-3 text-sm text-gray-600">
            <li className="hover:text-pink-600 cursor-pointer">Men</li>
            <li className="hover:text-pink-600 cursor-pointer">Women</li>
            <li className="hover:text-pink-600 cursor-pointer">Kids</li>
            <li className="hover:text-pink-600 cursor-pointer">Home & Living</li>
            <li className="hover:text-pink-600 cursor-pointer">Beauty</li>
            <li className="hover:text-pink-600 cursor-pointer">Gift Cards</li>
          </ul>
        </div>

        {/* Customer Policies */}
        <div>
          <h3 className="font-bold text-sm mb-5 uppercase">
            Customer Policies
          </h3>

          <ul className="space-y-3 text-sm text-gray-600">
            <li className="hover:text-pink-600 cursor-pointer">Contact Us</li>
            <li className="hover:text-pink-600 cursor-pointer">FAQ</li>
            <li className="hover:text-pink-600 cursor-pointer">Shipping</li>
            <li className="hover:text-pink-600 cursor-pointer">Cancellation</li>
            <li className="hover:text-pink-600 cursor-pointer">Returns</li>
            <li className="hover:text-pink-600 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="font-bold text-sm mb-5 uppercase">
            Useful Links
          </h3>

          <ul className="space-y-3 text-sm text-gray-600">
            <li className="hover:text-pink-600 cursor-pointer">Blog</li>
            <li className="hover:text-pink-600 cursor-pointer">Careers</li>
            <li className="hover:text-pink-600 cursor-pointer">Sitemap</li>
            <li className="hover:text-pink-600 cursor-pointer">Offers</li>
            <li className="hover:text-pink-600 cursor-pointer">Store Locator</li>
          </ul>
        </div>

        {/* Keep In Touch */}
        <div>
          <h3 className="font-bold text-sm mb-5 uppercase">
            Keep In Touch
          </h3>

          <p className="text-sm text-gray-600 mb-5">
            Connect with us on social media
          </p>

          <div className="flex gap-4 text-2xl text-gray-600">
            <FaFacebook className="cursor-pointer hover:text-pink-600 transition" />
            <FaInstagram className="cursor-pointer hover:text-pink-600 transition" />
            <FaTwitter className="cursor-pointer hover:text-pink-600 transition" />
            <FaYoutube className="cursor-pointer hover:text-pink-600 transition" />
            <FaLinkedin className="cursor-pointer hover:text-pink-600 transition" />
          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-300 py-5 text-center text-sm text-gray-500 px-4">
        © 2026 Myntra Clone. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;