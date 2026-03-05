import { motion } from "framer-motion";
import { Gift, Calendar, Instagram, Users, Percent, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

const offers = [
  {
    icon: Calendar,
    title: "Early Bird Discount",
    discount: "10% OFF",
    description: "Book your ride at least 3 days in advance and get 10% off on your total booking amount.",
    terms: "Cannot be combined with other offers. Valid for both sharing and private rides.",
    color: "bg-primary/10 text-primary",
    borderColor: "border-primary/20",
  },
  {
    icon: Instagram,
    title: "Instagram Follower Special",
    discount: "5% OFF",
    description: "Follow us on Instagram and show proof at booking to receive an exclusive discount on your ride.",
    terms: "Must be following at the time of booking. Valid for new followers only.",
    color: "bg-accent/10 text-accent",
    borderColor: "border-accent/20",
  },
  {
    icon: Users,
    title: "Group Booking Offer",
    discount: "15% OFF",
    description: "Booking for a group of 8 or more? Get a special group discount on sharing rides.",
    terms: "Minimum 8 people required. Valid for sharing rides only.",
    color: "bg-secondary/10 text-secondary",
    borderColor: "border-secondary/20",
  },
  {
    icon: Gift,
    title: "Returning Customer",
    discount: "10% OFF",
    description: "We value our loyal customers! Show your previous booking confirmation for a special discount.",
    terms: "Valid for customers who have booked with us before. Once per return visit.",
    color: "bg-ocean-deep/10 text-ocean-deep",
    borderColor: "border-ocean-deep/20",
  },
];

const Offers = () => {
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
              <Percent className="w-4 h-4" />
              Special Offers
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Exclusive Discounts & Deals
            </h1>
            <p className="text-muted-foreground text-lg">
              Take advantage of our special offers and make your boating experience even more affordable.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Offers Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {offers.map((offer, index) => (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-card rounded-2xl p-6 border-2 ${offer.borderColor} shadow-sm hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl ${offer.color} flex items-center justify-center flex-shrink-0`}>
                    <offer.icon className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {offer.title}
                      </h3>
                      <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-bold">
                        {offer.discount}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">
                      {offer.description}
                    </p>
                    <div className="bg-muted/50 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground">
                        <span className="font-medium">Terms: </span>
                        {offer.terms}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Avail */}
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
              How to Avail Discounts
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-card rounded-2xl p-8 shadow-md border border-border">
              <ol className="space-y-6">
                {[
                  { step: 1, text: "Choose your preferred offer from the options above" },
                  { step: 2, text: "Make sure you meet the eligibility criteria" },
                  { step: 3, text: "Book your ride through our website or contact us directly" },
                  { step: 4, text: "Mention the offer code or show proof when required" },
                  { step: 5, text: "Enjoy your discounted boat ride!" },
                ].map((item) => (
                  <li key={item.step} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full gradient-ocean flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-sm">{item.step}</span>
                    </div>
                    <span className="text-foreground pt-1">{item.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground mb-6">
              Ready to book your discounted ride?
            </p>
            <Link to="/booking">
              <Button size="lg" className="gradient-ocean text-primary-foreground">
                Book Now & Save
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Seasonal Offers */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-secondary" />
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">Coming Soon</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Seasonal & Festival Offers
            </h2>
            <p className="text-muted-foreground mb-8">
              Stay tuned for special discounts during festivals and holiday seasons. 
              Follow us on social media to be the first to know about our upcoming promotions.
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent/10 text-accent hover:bg-accent/20 transition-colors font-medium"
              >
                <Instagram className="w-5 h-5" />
                Follow on Instagram
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Offers;
