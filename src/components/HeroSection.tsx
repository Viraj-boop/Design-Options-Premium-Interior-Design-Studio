import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Star } from "lucide-react";
import heroImage from "@/assets/hero-interior.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury interior design by Design Options"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding pb-20 md:pb-32 w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <p className="text-sm md:text-base font-medium tracking-[0.3em] uppercase text-primary mb-4">
            Pune's Premium Interior Studio
          </p>

          <h1 className="text-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] mb-6">
            We Design
            <br />
            <span className="gradient-text">Spaces That</span>
            <br />
            Inspire
          </h1>

          <p className="text-muted-foreground text-base md:text-lg max-w-lg mb-8 font-light leading-relaxed">
            Transforming homes and commercial spaces with 17 years of expertise in
            residential & commercial interior design in Pune.
          </p>

          {/* Rating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="inline-flex items-center gap-3 glass-panel rounded-full px-5 py-3 mb-8"
          >
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < 4 ? "fill-primary text-primary" : i === 4 ? "fill-primary/50 text-primary/50" : "text-muted-foreground"}`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">4.4</span>
            <span className="text-sm text-muted-foreground">• 63 Reviews</span>
          </motion.div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:08460402869"
              className="flex items-center gap-2 px-8 py-4 rounded-full gradient-accent text-primary-foreground font-semibold text-base hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Get Free Consultation
            </a>
            <a
              href="https://wa.me/918460402869"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-full glass-panel text-foreground font-medium text-base hover:scale-105 transition-transform duration-300"
            >
              <MessageCircle className="w-5 h-5 text-primary" />
              WhatsApp Us
            </a>
            <a
              href="https://maps.google.com/?q=Design+Options+Viman+Nagar+Pune"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-full glass-panel text-foreground font-medium text-base hover:scale-105 transition-transform duration-300"
            >
              <MapPin className="w-5 h-5 text-primary" />
              Visit Studio
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-muted-foreground/30 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full gradient-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
