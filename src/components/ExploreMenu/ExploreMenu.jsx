import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";
import { motion } from "framer-motion";

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="explore-menu text-3xl font-bold " id="explore-menu">
      <h4  >Explore our menu</h4>
      <div className="explore-menu-card">
        <div className="explore-menu-list">
          {menu_list.map((item, index) => (
            <motion.div
              key={index}
              className="explore-menu-list-item"
              onClick={() =>
                setCategory((prev) =>
                  prev === item.menu_name ? "All" : item.menu_name
                )
              }
              
              animate={{ y: [0, -8, 0] }} 
              transition={{
                duration: 2,          
                repeat: Infinity,    
                ease: "easeInOut"
              }}
              whileHover={{ scale: 1.1 }} 
            >
              <img
                className={category === item.menu_name ? "active" : ""}
                src={item.menu_image}
                alt={item.menu_name}
              />
              <p>{item.menu_name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExploreMenu;
