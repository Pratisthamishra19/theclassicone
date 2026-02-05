import { motion, Variants } from "framer-motion";

const features = [
  {
    title: "Homemade Taste",
    description: "Every dish prepared with love, just like home",
    emoji: "🍽️",
  },
  {
    title: "Student-Friendly Prices",
    description: "Quality food that fits your budget perfectly",
    emoji: "🎓",
  },
  {
    title: "Fresh & Hygienic",
    description: "Only the freshest ingredients, always clean",
    emoji: "🌿",
  },
  {
    title: "Fast WhatsApp Orders",
    description: "Order in seconds, delivered in minutes",
    emoji: "⚡",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100 } as const,
  },
};

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            ❤️ Why Choose Us
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Why Students Love Us
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We're not just a café, we're your second home for great food and memories
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.4 }}
                className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-2xl flex items-center justify-center"
              >
                <span className="text-3xl">{feature.emoji}</span>
              </motion.div>
              <h3 className="text-lg font-display font-semibold text-card-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}