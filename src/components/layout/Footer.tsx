import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Instagram, Facebook, Anchor, Waves } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const Footer = () => {
  return (
    <footer className="bg-ocean-deep text-primary-foreground">
      {/* Wave decoration */}
      <div className="relative h-16 overflow-hidden bg-background">
        <svg
          className="absolute bottom-0 w-full h-16"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
        >
          <path
            fill="hsl(210, 80%, 25%)"
            d="M0,32L48,37.3C96,43,192,53,288,53.3C384,53,480,43,576,42.7C672,43,768,53,864,53.3C960,53,1056,43,1152,37.3C1248,32,1344,32,1392,32L1440,32L1440,64L1392,64C1344,64,1248,64,1152,64C1056,64,960,64,864,64C768,64,672,64,576,64C480,64,384,64,288,64C192,64,96,64,48,64L0,64Z"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Bienvenue Boating Service" className="h-14 w-14 object-contain rounded-lg bg-white/10 p-1" />
              <div>
                <span className="font-display text-xl font-semibold">Bienvenue</span>
                <span className="block text-sm text-primary-foreground/70">Boating Service</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Safe, Enjoyable & Memorable Boat Rides. Experience the beauty of the ocean with our professional team.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold flex items-center gap-2">
              <Anchor className="w-5 h-5" />
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Our Rides", path: "/rides" },
                { name: "Offers", path: "/offers" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold flex items-center gap-2">
              <Waves className="w-5 h-5" />
              Our Services
            </h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Sharing Boat Rides</li>
              <li>Private Boat Rides</li>
              <li>Group Bookings</li>
              <li>Special Occasions</li>
              <li>Sunset Cruises</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Contact Us
            </h4>
            <div className="space-y-3 text-sm">
              <a href="tel:+919361250941" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Phone className="w-4 h-4" />
                +91 93612 50941
              </a>
              <a href="tel:+918870214342" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Phone className="w-4 h-4" />
                +91 88702 14342
              </a>
              <a href="tel:+919486183148" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Phone className="w-4 h-4" />
                +91 94861 83148
              </a>
              <a href="mailto:pondymarinabienvenueboating@gmail.com" className="flex items-start gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Mail className="w-4 h-4 mt-0.5" />
                <span className="break-all">pondymarinabienvenueboating@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-primary-foreground/70">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Pondicherry Marina, Pondicherry, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/50">
              © {new Date().getFullYear()} Bienvenue Boating Service. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-primary-foreground/50">
              <Link to="/safety" className="hover:text-primary-foreground transition-colors">Safety Policy</Link>
              <Link to="/contact" className="hover:text-primary-foreground transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
