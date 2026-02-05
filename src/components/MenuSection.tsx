import { motion } from "framer-motion";
import { MenuCard } from "./MenuCard";

// Import menu images
import butterChicken from "@/assets/menu/butter-chicken.jpg";
import chickenBurger from "@/assets/menu/chicken-burger.jpg";
import masalaChai from "@/assets/menu/masala-chai.jpg";
import frenchFries from "@/assets/menu/french-fries.jpg";
import pizza from "@/assets/menu/pizza.jpg";
import coldCoffee from "@/assets/menu/cold-coffee.jpg";
import onionParatha from "@/assets/menu/onion-paratha.jpg";
import alooParatha from "@/assets/menu/aloo-paratha.jpg";
import maggi from "@/assets/menu/maggi.jpg";
import vegBurger from "@/assets/menu/veg-burger.jpg";
import hakkaNoodles from "@/assets/menu/hakka-noodles.jpg";

// Combo offers data
const comboOffers = [
  {
    name: "Student Combo",
    description: "Maggi + Cold Coffee - Perfect study fuel!",
    price: "₹99",
    originalPrice: "₹120",
    items: ["Masala Maggi", "Cold Coffee"],
  },
  {
    name: "Paratha Meal",
    description: "2 Aloo Paratha + Masala Chai + Pickle",
    price: "₹99",
    originalPrice: "₹115",
    items: ["Aloo Paratha x2", "Masala Chai"],
  },
  {
    name: "Burger Feast",
    description: "Chicken Burger + French Fries + Cold Coffee",
    price: "₹199",
    originalPrice: "₹260",
    items: ["Chicken Burger", "French Fries", "Cold Coffee"],
  },
  {
    name: "Noodle Mania",
    description: "Hakka Noodles + Masala Chai - Indo-Chinese delight!",
    price: "₹89",
    originalPrice: "₹105",
    items: ["Hakka Noodles", "Masala Chai"],
  },
];

const menuItems = [
  {
    name: "Butter Chicken",
    description: "Creamy tomato-based curry with tender chicken, served with naan",
    price: "₹180",
    image: butterChicken,
    isBestSeller: true,
  },
  {
    name: "Chicken Burger",
    description: "Juicy grilled chicken patty with cheese, lettuce & special sauce",
    price: "₹120",
    image: chickenBurger,
    isBestSeller: true,
  },
  {
    name: "Masala Chai",
    description: "Authentic Indian spiced tea with cardamom & cinnamon",
    price: "₹25",
    image: masalaChai,
  },
  {
    name: "French Fries",
    description: "Crispy golden fries served with ketchup & mayo dips",
    price: "₹60",
    image: frenchFries,
  },
  {
    name: "Margherita Pizza",
    description: "Fresh tomato sauce, mozzarella cheese & basil on thin crust",
    price: "₹150",
    image: pizza,
    isBestSeller: true,
  },
  {
    name: "Cold Coffee",
    description: "Chilled coffee frappe with whipped cream & chocolate drizzle",
    price: "₹80",
    image: coldCoffee,
  },
  {
    name: "Onion Paratha",
    description: "Crispy golden paratha stuffed with spiced onions, served with butter",
    price: "₹40",
    image: onionParatha,
  },
  {
    name: "Aloo Paratha",
    description: "Stuffed potato paratha with yogurt and pickle on the side",
    price: "₹45",
    image: alooParatha,
    isBestSeller: true,
  },
  {
    name: "Masala Maggi",
    description: "Hot & spicy Maggi noodles with veggies and special masala",
    price: "₹40",
    image: maggi,
    isBestSeller: true,
  },
  {
    name: "Veg Burger",
    description: "Crispy veg patty with cheese, lettuce & tangy sauce",
    price: "₹90",
    image: vegBurger,
  },
  {
    name: "Hakka Noodles",
    description: "Indo-Chinese stir-fried noodles with vegetables & soy sauce",
    price: "₹80",
    image: hakkaNoodles,
    isBestSeller: true,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export function MenuSection() {
  const handleComboOrder = (comboName: string, items: string[]) => {
    const message = encodeURIComponent(
      `Hi, I want to order ${comboName} (${items.join(", ")}) from The Classic Cafe.`
    );
    window.open(`https://wa.me/918265933180?text=${message}`, "_blank");
  };

  return (
    <section id="menu" className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Combo Offers Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-2 bg-badge-hot/20 rounded-full text-badge-hot text-sm font-bold mb-4 animate-pulse">
              🔥 COMBO OFFERS - Save More!
            </span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {comboOffers.map((combo, index) => (
              <motion.div
                key={combo.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleComboOrder(combo.name, combo.items)}
                className="relative bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/30 rounded-2xl p-4 cursor-pointer hover:border-primary transition-all duration-300 group"
              >
                <div className="absolute -top-3 -right-3 bg-badge-hot text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">
                  SAVE {Math.round(((parseInt(combo.originalPrice.slice(1)) - parseInt(combo.price.slice(1))) / parseInt(combo.originalPrice.slice(1))) * 100)}%
                </div>
                <h4 className="font-display font-bold text-foreground text-lg mb-1">
                  {combo.name}
                </h4>
                <p className="text-muted-foreground text-xs mb-3 line-clamp-2">
                  {combo.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-primary">{combo.price}</span>
                    <span className="text-sm text-muted-foreground line-through">{combo.originalPrice}</span>
                  </div>
                  <span className="text-xs text-primary font-medium group-hover:underline">
                    Order →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            🍽️ Our Menu
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Delicious Homemade Food
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Made with love, served with a smile. Order your favorites directly on WhatsApp!
          </p>
        </motion.div>

        {/* Menu Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {menuItems.map((item) => (
            <motion.div key={item.name} variants={itemVariants}>
              <MenuCard {...item} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}