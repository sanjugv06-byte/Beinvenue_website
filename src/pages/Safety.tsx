import { motion } from "framer-motion";
import { ShieldCheck, Heart, Anchor, AlertTriangle, CheckCircle, Users } from "lucide-react";
import Layout from "@/components/layout/Layout";
import safetyImage from "@/assets/safety-equipment.jpg";
import captainImage from "@/assets/captain.jpg";

const safetyFeatures = [
  {
    icon: ShieldCheck,
    title: "Certified Life Jackets",
    description: "Every passenger is provided with certified safety life jackets that meet international safety standards.",
  },
  {
    icon: Anchor,
    title: "Well-Maintained Boats",
    description: "Our boats undergo regular maintenance and safety inspections to ensure they're in perfect working condition.",
  },
  {
    icon: Users,
    title: "Experienced Crew",
    description: "All our captains and crew members are trained professionals with years of experience navigating local waters.",
  },
  {
    icon: Heart,
    title: "First Aid Ready",
    description: "Every boat is equipped with first aid kits and emergency supplies for any situation.",
  },
];

const safetyProcedures = [
  "Pre-ride safety briefing for all passengers",
  "Life jacket fitting and adjustment assistance",
  "Weather monitoring before every departure",
  "Emergency communication equipment on board",
  "Regular crew training and certification updates",
  "Capacity limits strictly enforced",
];

const Safety = () => {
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
              <ShieldCheck className="w-4 h-4" />
              Safety First
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Your Safety is Our Priority
            </h1>
            <p className="text-muted-foreground text-lg">
              We take every precaution to ensure your boat ride is not just enjoyable, but completely safe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Safety Features Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {safetyFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-sm border border-border/50 text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Safety Equipment Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={safetyImage}
                alt="Safety equipment"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">Our Equipment</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                Top-Quality Safety Gear
              </h2>
              <p className="text-muted-foreground mb-6">
                We invest in the best safety equipment to ensure every passenger feels secure during their ride. 
                Our life jackets are regularly inspected and replaced to maintain the highest safety standards.
              </p>
              <ul className="space-y-3">
                {[
                  "High-visibility orange life jackets",
                  "Adult and child sizes available",
                  "Adjustable straps for perfect fit",
                  "Whistle attached for emergencies",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experienced Team Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">Our Team</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                Experienced Professionals
              </h2>
              <p className="text-muted-foreground mb-6">
                Our captains and crew members are not just skilled navigators – they're trained safety 
                professionals who prioritize your wellbeing above everything else.
              </p>
              <ul className="space-y-3">
                {[
                  "Licensed and certified boat operators",
                  "Years of experience in local waters",
                  "Regular safety training updates",
                  "First aid and emergency response certified",
                  "Customer service excellence",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <img
                src={captainImage}
                alt="Our experienced captain"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Safety Procedures */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">Our Protocols</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
              Safety Procedures
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto bg-card rounded-2xl p-8 shadow-md border border-border"
          >
            <ul className="space-y-4">
              {safetyProcedures.map((procedure, index) => (
                <li key={procedure} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-semibold text-sm">{index + 1}</span>
                  </div>
                  <span className="text-foreground pt-1">{procedure}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Important Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-2xl mx-auto mt-8 bg-accent/5 rounded-2xl p-6 border border-accent/20"
          >
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-accent flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-foreground mb-1">Important Notice</h4>
                <p className="text-sm text-muted-foreground">
                  Boat rides may be cancelled or rescheduled in case of adverse weather conditions. 
                  This decision is made for your safety and full refunds will be provided in such cases.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Safety;
