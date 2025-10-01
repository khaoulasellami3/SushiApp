import React from "react";
import { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdDeliveryDining } from "react-icons/md";
import { GiFoodTruck } from "react-icons/gi";
import { BsCartCheckFill } from "react-icons/bs";
import hp from "../assets/hp.png"
import Operation from "../components/Operation";
import GetApp from "../components/GetApp";
import Review from "../components/Reviews";
import Footer from "../components/Footer";
import ExploreMenu from "../components/ExploreMenu/ExploreMenu";
import FoodDisplay from "../components/FoodDisplay/FoodDisplay";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";










export default function Home() {

  const [category, setCategory] = useState("All");
  const navigate = useNavigate();

  return (
    <>

  
  
   <section className=" bg-gradient-to-r from-white to-red-300 text-black dark:text-red-600 flex flex-col-reverse lg:flex-row items-center md:justify-between px-5 lg:px-8 gap-8    ">

 


     <div className="lg:w-1/2 w-full text-center lg:text-left">
        

         <motion.h1
        className="text-4xl md:text-5xl font-bold leading-tight"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Most <span className="text-red-600">Fastest</span> Food
        <br /> <span className="text-red-600">Delivery</span> Service
      </motion.h1>

     
      <motion.p
        className="mt-4 text-red-600 dark:text-red-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        Enter your location to get your nearest restaurants or get deliver
        foods & enjoy. Happy foodie life
      </motion.p>

    
      <motion.div
        className="mt-6 flex flex-col sm:flex-row items-center gap-3"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <motion.div
          className="flex items-center bg-white rounded-full px-4 py-2 text-black w-full sm:w-auto"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <FaMapMarkerAlt className="text-red-600 mr-2" />
          <input
            type="text"
            placeholder="Ariana ,Tunisia"
            className="outline-none w-full bg-transparent"
          />
        </motion.div>

        <motion.button
          className="bg-[rgb(246,4,4)] hover:bg-[rgb(246,4,4)] transition text-white font-semibold rounded-full px-6 py-2"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
           onClick={() => navigate("/menu")} 
        >
          Order Now
        </motion.button>
      </motion.div>

          
      </div>
     

      

      <div className="lg:w-1/2 w-full relative flex justify-center pt-32 mb-10 lg:mb-0">
        <img
          src={hp}
          alt="Delivery Guy"
          className="rounded-full w-[350px] h-[350px] md:w-[400px] md:h-[400px] object-cover"
        />
      </div>
     
      </section>

      <div className="container mx-auto px-4">

    <ExploreMenu category={category} setCategory={setCategory} className="mb-8" />
     <FoodDisplay category={category}  className="mb-8"/>
      <Operation/>
       </div>
      <GetApp/>
        <Review/>
       <Footer/>   
   
    </>
  )
  
}