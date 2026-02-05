import { motion } from "framer-motion";
import { MessageCircle, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_URL = "https://wa.me/918265933180?text=Hi%2C%20I%20want%20to%20order%20from%20The%20Classic%20Cafe.";

export function MobileOrderBar() {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 100 }}
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-card/95 backdrop-blur-lg border-t border-border shadow-2xl"
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Utensils className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-foreground">
              Hungry? Order in 10 seconds 🍔
            </span>
          </div>
          <Button
            asChild
            size="sm"
            className="bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground pulse-glow shrink-0"
          >
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4 mr-1.5" />
              Order
            </a>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}