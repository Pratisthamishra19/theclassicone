import { motion } from "framer-motion";
import { ShoppingBag, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  isBestSeller?: boolean;
}

export function MenuCard({
  name,
  description,
  price,
  image,
  isBestSeller = false,
}: MenuCardProps) {
  const whatsappMessage = encodeURIComponent(
    `Hi, I want to order ${name} from The Classic Cafe.`
  );
  const whatsappUrl = `https://wa.me/918265933180?text=${whatsappMessage}`;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      className="group relative bg-card rounded-2xl overflow-hidden shadow-lg card-glow"
    >
      {/* Best Seller Badge */}
      {isBestSeller && (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-badge-hot text-primary-foreground px-3 py-1.5 rounded-full text-xs font-semibold">
          <Flame className="w-3 h-3" />
          Best Seller
        </div>
      )}

      {/* Image Container - Perfect Square */}
      <div className="aspect-square overflow-hidden">
        <motion.img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-display font-semibold text-card-foreground">
            {name}
          </h3>
          <span className="text-lg font-bold text-primary">{price}</span>
        </div>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>
        <Button
          asChild
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground pulse-glow"
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <ShoppingBag className="w-4 h-4 mr-2" />
            Order Now
          </a>
        </Button>
      </div>
    </motion.div>
  );
}