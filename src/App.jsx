import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import AboutUs from "./pages/AboutUs";
import Offers from "./pages/Offers";
import Cart from "./pages/Cart/Cart";
import Signup from "./pages/Signup/Signup";





export default function App() {
  return (
    <>
  <div className="relative min-h-screen">
      
     
    
      <Navbar />
     
      <Routes>
        <Route path="/" element={<Home />}  />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about-us" element={<AboutUs />} />
         <Route path="/offers" element={<Offers />} />
        <Route path="/cart" element ={<Cart/>}/>
        
  <Route path="/signup" element={<Signup />} />

        
      </Routes>
       </div>
   
     
    </>
  );
}
