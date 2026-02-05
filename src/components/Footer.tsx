import { motion } from "framer-motion";
import { MessageCircle, Clock, Heart, Instagram, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer id="order" className="bg-gradient-to-b from-secondary to-secondary/95 text-secondary-foreground py-16 md:py-20">
      <div className="container mx-auto px-4">
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 pb-12 border-b border-primary-foreground/10"
        >
          <h3 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
            Ready to Order? 🍔
          </h3>
          <p className="text-primary-foreground/70 mb-6 max-w-md mx-auto">
            Skip the wait! Order directly on WhatsApp and get your food fast.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground px-8 py-6 text-lg pulse-glow"
          >
            <a href="https://wa.me/918265933180" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5 mr-2" />
              Order Now on WhatsApp
            </a>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left md:col-span-1"
          >
            <h3 className="text-2xl font-display font-bold text-primary mb-3">
              The Classic Cafe
            </h3>
            <p className="text-primary-foreground/70 text-sm mb-4">
              Home Made Taste ❤️
              <br />
              Your favorite student café
            </p>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Instagram className="w-5 h-5 text-primary-foreground" />
              </a>
              <a
                href="https://wa.me/918265933180"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-whatsapp/20 flex items-center justify-center hover:bg-whatsapp/40 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-whatsapp" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center md:text-left"
          >
            <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-primary-foreground/70 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#menu" className="text-primary-foreground/70 hover:text-primary transition-colors">Menu</a></li>
              <li><a href="#why-us" className="text-primary-foreground/70 hover:text-primary transition-colors">Why Us</a></li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-center md:text-left"
          >
            <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://wa.me/918265933180"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-whatsapp transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  +91 82659 33180
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-primary-foreground/70">
                <MapPin className="w-4 h-4" />
                Near College Campus
              </li>
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center md:text-left"
          >
            <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Opening Hours
            </h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Mon - Sat: 8 AM - 10 PM
              </li>
              <li className="pl-6">Sunday: 9 AM - 9 PM</li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-primary-foreground/60 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-primary fill-primary" /> for students
          </p>
          <p className="text-primary-foreground/50 text-xs">
            © 2024 The Classic Cafe. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}