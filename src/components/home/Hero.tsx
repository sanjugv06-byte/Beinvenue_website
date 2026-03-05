import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Anchor, Calendar, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import slide images
import fishingHarbour from "@/assets/slides/fishing-harbour.jpg";
import mangroveForest from "@/assets/slides/mangrove-forest.jpg";
import arikamedu from "@/assets/slides/arikamedu.jpg";
import oceanMouth from "@/assets/slides/ocean-mouth.jpg";
import sunsetRide from "@/assets/slides/sunset-ride.jpg";

const slides = [
  { image: fishingHarbour, title: "Fishing Harbour" },
  { image: mangroveForest, title: "Mangrove Forest" },
  { image: arikamedu, title: "Arikamedu" },
  { image: oceanMouth, title: "Ocean Mouth" },
  { image: sunsetRide, title: "Sunset Rides" },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image Slideshow - All images stacked for smooth crossfade */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <motion.img
            key={index}
            src={slide.image}
            alt={slide.title}
            initial={false}
            animate={{
              opacity: index === currentSlide ? 1 : 0,
              scale: index === currentSlide ? 1 : 1.05
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="w-full h-full object-cover absolute inset-0"
          />
        ))}
        {/* Lighter gradient for better image visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/50 via-ocean-deep/30 to-ocean-deep/70" />
      </div>


      {/* Animated Wave Overlay */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-24 md:h-32"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <motion.path
            initial={{ d: "M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z" }}
            animate={{
              d: [
                "M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z",
                "M0,80 C360,20 720,100 1080,40 C1260,60 1380,80 1440,40 L1440,120 L0,120 Z",
                "M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z",
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            fill="hsl(var(--background))"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center text-primary-foreground"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 mb-6"
          >
            <Anchor className="w-4 h-4" />
            <span className="text-sm font-medium">Welcome to Bienvenue Boating Service</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
          >
            Safe, Enjoyable &{" "}
            <span className="text-secondary">Memorable</span>{" "}
            Boat Rides
          </motion.h1>

          {/* Current Location Label */}
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-4"
          >
            <span className="inline-block px-6 py-2 rounded-full bg-secondary text-white font-semibold shadow-lg shadow-secondary/40 border border-white/20 backdrop-blur-sm transition-all hover:scale-105">
              Explore: {slides[currentSlide].title}
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto"
          >
            Experience the beauty of Pondicherry waters with our professional team.
            Visit Fishing Harbour, Mangrove Forest, Arikamedu & more.
          </motion.p>

        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
