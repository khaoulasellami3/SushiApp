import Footer from "../components/Footer";
import SMImage from "../assets/SM.jpg";
import { FaShippingFast, FaStar, FaSmile } from "react-icons/fa";

const AboutUs = () => {
  return (
    <div
      className="flex flex-col min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${SMImage})` }}
    >
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-3xl bg-[rgba(255,192,203,0.3)] backdrop-blur-md rounded-2xl shadow-xl p-8 md:p-12">
          
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
            About SushiTu
          </h2>
          
          <p className="text-black mb-4 text-lg">
            Welcome to <span className="font-semibold">SushiTu</span>, your go-to platform for fresh, delicious sushi delivered right to your doorstep! 🍣
          </p>
          <p className="text-black mb-4 text-lg">
            We make ordering sushi easy and fun. Browse our menu, choose your favorite rolls, and enjoy fast delivery from the best sushi chefs in town.
          </p>
          <p className="text-black mb-6 text-lg">
            Our mission is to bring authentic Japanese flavors to your home while providing a seamless online experience. Join us today and satisfy your sushi cravings with just a few clicks!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="flex flex-col items-center text-center">
              <FaShippingFast className="text-red-600 text-3xl mb-2" />
              <h3 className="font-bold text-lg mb-1">Fast Delivery</h3>
              <p className="text-black text-sm">Get your sushi in no time, fresh and hot!</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <FaStar className="text-red-600 text-3xl mb-2" />
              <h3 className="font-bold text-lg mb-1">Top Quality</h3>
              <p className="text-black text-sm">Only the best ingredients and chefs.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <FaSmile className="text-red-600 text-3xl mb-2" />
              <h3 className="font-bold text-lg mb-1">Easy Ordering</h3>
              <p className="text-black text-sm">Simple and fun user experience for everyone.</p>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutUs;
