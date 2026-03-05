import { motion } from "framer-motion";
import { Users, Lock, ShieldCheck, CalendarCheck } from "lucide-react";

const highlights = [
  {
    icon: Users,
    title: "Sharing Ride",
    description: "Join other travelers for a budget-friendly group experience on our boats.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Lock,
    title: "Private Ride",
    description: "Exclusive boat booking for you and your group with complete privacy.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: ShieldCheck,
    title: "Safety First",
    description: "Certified safety equipment and experienced professionals on every ride.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: CalendarCheck,
    title: "Easy Booking",
    description: "Simple online booking system with instant confirmation and seat selection.",
    color: "bg-ocean-deep/10 text-ocean-deep",
  },
];

const Highlights = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-secondary font-display text-6xl md:text-6xl font-bold mb-6">Why Choose Us</h1>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
            Your Perfect Boat Experience
          </h2>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-border/50"
            >
              <div className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
