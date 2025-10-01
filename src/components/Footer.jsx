import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-zinc-900 dark:bg-[#1F1D2B] text-red-700 dark:text-white pt-16 pb-10 px-6 lg:px-20 transition-colors duration-300">
      <div className="grid md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-red-600 mb-4">SushiTu</h2>
          <p className="text-zinc-400 dark:text-gray-300">
            Your SushiTu app for delicious and fast Asian food delivery. Taste the joy
            at your doorstep.
          </p>
          <div className="flex gap-4 mt-4 text-red-600">
            <FaFacebookF className="hover:text-red-600 cursor-pointer" />
            <FaInstagram className="hover:text-red-600 cursor-pointer" />
            <FaTwitter className="hover:text-red-600 cursor-pointer" />
            <FaLinkedinIn className="hover:text-red-600 cursor-pointer" />
          </div>
        </div>

    
        <div>
          <h3 className="text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-zinc-400 dark:text-gray-300">
            <li>
              <a>About Us</a>
            </li>
            <li>
              <a> Careers</a>
            </li>
            <li>
              <a> Blog</a>
            </li>
            <li>
              <a> Press</a>
            </li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-lg font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-zinc-400 dark:text-gray-300">
            <li>
              <a >Help Center</a>
            </li>
            <li>
              <a>Safety Center</a>
            </li>
            <li>
              <a>FAQs</a>
            </li>
            <li>
              <a>Contact Support</a>
            </li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-zinc-400 dark:text-gray-300">
            <li >Email: SushiTu@gmail.com </li>
            <li>Phone: +216 22222222 </li>
            <li >Ariana Tunisia</li>
          </ul>
        </div>
      </div>

    
      <div className="text-center text-sm text-zinc-300 border-t mt-4 pt-4">
        @copyright developed by champion programmers | All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
