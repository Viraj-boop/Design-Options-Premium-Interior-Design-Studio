import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, MapPin } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-panel py-3" : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#hero" className="text-display text-2xl md:text-3xl tracking-wider">
            <span className="gradient-text">Design</span>{" "}
            <span className="text-foreground">Options</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 tracking-wide uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:08460402869"
              className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm text-foreground hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call
            </a>
            <a
              href="https://wa.me/918460402869"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full gradient-accent text-sm font-semibold text-primary-foreground"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-foreground transition-transform duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-foreground transition-opacity duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-foreground transition-transform duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg pt-24 px-8"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="text-display text-4xl text-foreground"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex gap-3 pt-6">
                <a href="tel:08460402869" className="flex items-center gap-2 px-6 py-3 rounded-full glass-panel text-foreground">
                  <Phone className="w-5 h-5" /> Call Now
                </a>
                <a href="https://wa.me/918460402869" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-full gradient-accent text-primary-foreground font-semibold">
                  <MessageCircle className="w-5 h-5" /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating CTA - Mobile */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden flex gap-3">
        <a href="tel:08460402869" className="flex items-center gap-2 px-5 py-3 rounded-full glass-panel text-foreground text-sm font-medium shadow-lg">
          <Phone className="w-4 h-4 text-primary" /> Call
        </a>
        <a href="https://wa.me/918460402869" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-full gradient-accent text-primary-foreground text-sm font-semibold shadow-lg">
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
        <a href="https://maps.google.com/?q=Design+Options+Viman+Nagar+Pune" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-full glass-panel text-foreground text-sm font-medium shadow-lg">
          <MapPin className="w-4 h-4 text-primary" /> Map
        </a>
      </div>
    </>
  );
};

export default Navbar;
