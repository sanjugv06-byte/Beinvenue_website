import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, Crown, Clock, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import sharingRideImage from "@/assets/sharing-ride.jpg";
import privateRideImage from "@/assets/private-ride.jpg";

const rides = [
  {
    type: "sharing",
    title: "Sharing Ride",
    description: "Perfect for solo travelers or small groups looking for an affordable boat experience.",
    image: sharingRideImage,
    icon: Users,
    features: [
      "Group-based booking",
      "Per-seat pricing",
      "Meet new travelers",
      "Budget-friendly option",
    ],
    cta: "Book Seats",
    gradient: "from-secondary to-primary",
  },
  {
    type: "private",
    title: "Private Ride",
    description: "Exclusive experience with full privacy. Ideal for families, couples, or corporate groups.",
    image: privateRideImage,
    icon: Crown,
    features: [
      "Entire boat reserved",
      "No waiting time",
      "Complete privacy",
      "Customizable experience",
    ],
    cta: "Book Private",
    gradient: "from-primary to-ocean-deep",
  },
];

const RideTypes = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-secondary font-display text-6xl md:text-6xl font-bold mb-6">Choose your adventure</h1>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
            Two Ways to Ride
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Whether you prefer sharing the experience with others or having the entire boat to yourself,
            we have the perfect option for you.
          </p>
        </motion.div>

        {/* Ride Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {rides.map((ride, index) => (
            <motion.div
              key={ride.type}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-border/50"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={ride.image}
                  alt={ride.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${ride.gradient} opacity-60`} />
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-background/90 backdrop-blur-sm rounded-full px-4 py-2">
                  <ride.icon className="w-5 h-5 text-primary" />
                  <span className="font-medium text-sm">{ride.title}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                  {ride.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {ride.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {ride.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="w-4 h-4 text-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Info */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6 pb-6 border-b border-border">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>1 Hour</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>Max 14 Members</span>
                  </div>
                </div>

                {/* CTA */}
                <Link to="/booking">
                  <Button className="w-full gradient-ocean text-primary-foreground group-hover:shadow-md transition-shadow">
                    {ride.cta}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RideTypes;
