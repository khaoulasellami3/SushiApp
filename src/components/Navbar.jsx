import React from "react";
import { Link } from "react-router-dom";

import { FaShoppingCart } from "react-icons/fa";
import { GiSushis  } from "react-icons/gi";


const Navbar = () => {
  return (
    <header className=" bg-gradient-to-r from-white to-red-300 backdrop-blur-0 text-black flex items-center space-x-11 justify-around px-5 py-4 transition-colors duration-300 ">
       <div className="flex items-center gap-2 text-4xl font-bold text-[rgb(246,4,4)]">
        <GiSushis  />
        <span>SushiTu</span>
      </div>
      <div className="flex items-center space-x-8">
          <nav className="flex items-center space-x-8 ">
  <Link to="/" className="hover:text-[rgb(246,4,4)] transition">
    Home
  </Link>
  <Link to="/menu" className="hover:text-[rgb(246,4,4)] transition">
    Menu
  </Link>
  <Link to="/offers" className="hover:text-[rgb(246,4,4)] transition">
    Offers
  </Link>
  <Link to="/about-us" className="hover:text-[rgb(246,4,4)] transition">
    About Us
  </Link>
 
</nav>
       
        <Link to="/cart" className="hidden md:flex text-[rgb(246,4,4)] text-xl">
  <FaShoppingCart />
</Link>
     
    <Link
  to="/signup"
  className="border border-[rgb(246,4,4)] text-black px-4 py-2 rounded-full hover:bg-[rgb(246,4,4)] hover:text-white transition"
>
  Sign Up
</Link>
      
      </div>
    </header>
  );
};

export default Navbar;

