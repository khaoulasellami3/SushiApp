import FoodDisplay from "../components/FoodDisplay/FoodDisplay";
import Footer from "../components/Footer"

const Menu = () => {
  return (
    <div className="flex flex-col min-h-screen">
    
      <main className="flex-1 px-8 py-12">
       
        <div className="mb-16">
          <FoodDisplay category="All" />
        </div>
      </main>

   
      <Footer />
    </div>
  );
};

export default Menu;