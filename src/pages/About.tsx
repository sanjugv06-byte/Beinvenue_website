import { motion } from "framer-motion";
import { Anchor, Heart, Shield, Users, Award, Clock } from "lucide-react";
import Layout from "@/components/layout/Layout";
import aboutHeroImage from "@/assets/about-hero.jpg";
import captainImage from "@/assets/captain.jpg";

const stats = [
  { value: "500+", label: "Happy Customers", icon: Heart },
  { value: "3+", label: "Years Experience", icon: Award },
  { value: "100%", label: "Safety Record", icon: Shield },
  { value: "14", label: "Boat Capacity", icon: Users },
];

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Every ride is equipped with certified safety gear and follows strict safety protocols. Your wellbeing is our top priority.",
  },
  {
    icon: Heart,
    title: "Customer Comfort",
    description: "We go above and beyond to ensure every guest feels comfortable, relaxed, and cared for throughout their journey.",
  },
  {
    icon: Award,
    title: "Professional Service",
    description: "Our experienced team of captains and crew members are trained professionals dedicated to exceptional service.",
  },
  {
    icon: Clock,
    title: "Memorable Experiences",
    description: "We create lasting memories with breathtaking views, smooth rides, and an atmosphere of joy and adventure.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={aboutHeroImage}
            alt="Sunset boat ride"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/70 to-ocean-deep/90" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-secondary font-medium text-sm uppercase tracking-wider mb-4">
              <Anchor className="w-4 h-4" />
              About Us
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Our Story
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Dedicated to providing safe, enjoyable, and memorable boat experiences in the beautiful waters of Pondicherry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="font-display text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">Who We Are</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                Welcome to Bienvenue Boating Service
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  At Bienvenue Boating Service, we believe that every moment on the water should be special. 
                  Founded with a passion for the ocean and a commitment to excellence, we have been serving 
                  visitors and locals in Pondicherry with premium boat ride experiences.
                </p>
                <p>
                  Our name "Bienvenue" means "Welcome" in French, reflecting the warm hospitality that 
                  Pondicherry is known for. We carry this spirit in everything we do – from the moment 
                  you book with us to the time you step off our boat with unforgettable memories.
                </p>
                <p>
                  With well-maintained boats, certified safety equipment, and a team of experienced 
                  professionals, we ensure that your journey with us is not just safe but truly memorable. 
                  Whether you're celebrating a special occasion, exploring with family, or seeking a 
                  peaceful escape, we're here to make it perfect.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src={captainImage}
                alt="Our professional captain"
                className="rounded-2xl shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-lg max-w-xs hidden md:block">
                <p className="font-display text-lg font-semibold mb-1">Experienced Crew</p>
                <p className="text-sm text-primary-foreground/80">
                  Our captains have years of experience navigating these waters safely.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
              What Drives Us
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-sm border border-border/50"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
