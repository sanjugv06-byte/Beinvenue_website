import { motion } from "framer-motion";
import { Users, Crown, Clock, Check, Info, Anchor } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import sharingRideImage from "@/assets/sharing-ride.jpg";
import privateRideImage from "@/assets/private-ride.jpg";

const rideDetails = [
  {
    type: "sharing",
    title: "Sharing Ride",
    subtitle: "Budget-Friendly Group Experience",
    description: "Join other travelers for a social and affordable boat experience. Perfect for solo travelers, couples, or small groups looking to explore the waters without breaking the bank.",
    image: sharingRideImage,
    icon: Users,
    color: "bg-secondary",
    features: [
      { title: "Group-Based Booking", desc: "Share the boat with other guests" },
      { title: "Per-Seat Pricing", desc: "Pay only for the seats you need" },
      { title: "Scheduled Departures", desc: "Fixed time slots available daily" },
      { title: "Meet New People", desc: "Great opportunity to make new friends" },
    ],
    notes: [
      "Seats are shared with other travelers",
      "Possible waiting time if slot isn't full",
      "Boat departs once minimum capacity is reached",
    ],
    pricing: "Per Seat",
  },
  {
    type: "private",
    title: "Private Ride",
    subtitle: "Exclusive & Personalized Experience",
    description: "Reserve the entire boat for your group and enjoy complete privacy. Ideal for family outings, romantic dates, birthdays, corporate events, or any special celebration.",
    image: privateRideImage,
    icon: Crown,
    color: "bg-primary",
    features: [
      { title: "Entire Boat Reserved", desc: "The whole boat is yours" },
      { title: "No Waiting Time", desc: "Depart at your scheduled time" },
      { title: "Complete Privacy", desc: "Just you and your group" },
      { title: "Flexible Experience", desc: "Customize your journey" },
    ],
    notes: [
      "Fixed price regardless of group size",
      "Ideal for up to 14 members",
      "Perfect for special occasions",
    ],
    pricing: "Per Boat",
  },
];

const Rides = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-12 pb-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 text-secondary font-medium text-sm uppercase tracking-wider mb-4">
              <Anchor className="w-4 h-4" />
              Our Rides
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Choose Your Perfect Ride
            </h1>
            <p className="text-muted-foreground text-lg">
              Whether you want to share the adventure or have an exclusive experience, 
              we have the perfect option for every traveler.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Common Info */}
      <section className="py-8 bg-primary/5 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <span className="font-medium">Duration: 1 Hour</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <span className="font-medium">Max Capacity: 14 Members</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ride Details */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {rideDetails.map((ride, index) => (
              <motion.div
                key={ride.type}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <img
                    src={ride.image}
                    alt={ride.title}
                    className="rounded-2xl shadow-lg w-full"
                  />
                  <div className={`absolute top-4 left-4 ${ride.color} text-primary-foreground px-4 py-2 rounded-full flex items-center gap-2`}>
                    <ride.icon className="w-4 h-4" />
                    <span className="font-medium text-sm">{ride.pricing}</span>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${ride.color}/10 flex items-center justify-center`}>
                      <ride.icon className={`w-6 h-6 ${ride.type === 'sharing' ? 'text-secondary' : 'text-primary'}`} />
                    </div>
                    <div>
                      <h2 className="font-display text-3xl font-bold text-foreground">
                        {ride.title}
                      </h2>
                      <p className="text-muted-foreground">{ride.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {ride.description}
                  </p>

                  {/* Features */}
                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    {ride.features.map((feature) => (
                      <div key={feature.title} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-4 h-4 text-secondary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">{feature.title}</p>
                          <p className="text-xs text-muted-foreground">{feature.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Notes */}
                  <div className="bg-muted/50 rounded-xl p-4 mb-6">
                    <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                      <Info className="w-4 h-4 text-primary" />
                      Good to Know
                    </div>
                    <ul className="space-y-1">
                      {ride.notes.map((note) => (
                        <li key={note} className="text-sm text-muted-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link to="/booking">
                    <Button size="lg" className="gradient-ocean text-primary-foreground">
                      Book {ride.title}
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Quick Comparison
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto bg-card rounded-2xl shadow-md overflow-hidden border border-border"
          >
            <div className="grid grid-cols-3 text-center">
              <div className="p-4 bg-muted font-medium text-foreground">Feature</div>
              <div className="p-4 bg-secondary/10 font-medium text-secondary">Sharing Ride</div>
              <div className="p-4 bg-primary/10 font-medium text-primary">Private Ride</div>
            </div>
            {[
              { feature: "Pricing Model", sharing: "Per Seat", private: "Per Boat" },
              { feature: "Privacy", sharing: "Shared", private: "Complete" },
              { feature: "Waiting Time", sharing: "Possible", private: "None" },
              { feature: "Duration", sharing: "1 Hour", private: "1 Hour" },
              { feature: "Max Capacity", sharing: "14 Seats", private: "14 Members" },
              { feature: "Best For", sharing: "Solo/Couples", private: "Groups/Events" },
            ].map((row, index) => (
              <div
                key={row.feature}
                className={`grid grid-cols-3 text-center ${
                  index % 2 === 0 ? "bg-background" : "bg-muted/30"
                }`}
              >
                <div className="p-4 text-sm font-medium text-foreground">{row.feature}</div>
                <div className="p-4 text-sm text-muted-foreground">{row.sharing}</div>
                <div className="p-4 text-sm text-muted-foreground">{row.private}</div>
              </div>
            ))}
          </motion.div>

          <div className="text-center mt-8">
            <Link to="/booking">
              <Button size="lg" className="gradient-ocean text-primary-foreground">
                Book Your Ride Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Rides;
