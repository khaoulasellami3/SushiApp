import Footer from "../components/Footer";

const Offers = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[rgba(255,192,203,0.3)] backdrop-blur-md">
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            Stay tuned!
          </h2>
          <p className="text-gray-700 text-lg">
            Our offers are coming soon. 🍣
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Offers;
