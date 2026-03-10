import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, Mail, Navigation } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mb-16"
      >
        <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">Get In Touch</p>
        <h2 className="text-display text-5xl md:text-7xl text-foreground">
          Let's <span className="gradient-text">Talk</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="space-y-8"
        >
          <div className="glass-panel rounded-lg p-6 flex items-start gap-4">
            <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-display text-xl text-foreground mb-1">Studio Address</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Building No - 305, 10 Bizz Park,<br />
                Beside Symbiosis Law College, Airport Road,<br />
                Viman Nagar, Pune - 411014, Maharashtra
              </p>
              <a
                href="https://maps.google.com/?q=Design+Options+10+Bizz+Park+Viman+Nagar+Pune"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 text-sm text-primary hover:underline"
              >
                <Navigation className="w-4 h-4" /> Get Directions
              </a>
            </div>
          </div>

          <div className="glass-panel rounded-lg p-6 flex items-start gap-4">
            <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-display text-xl text-foreground mb-1">Call Us</h3>
              <a href="tel:08460402869" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                084 6040 2869
              </a>
              <p className="text-xs text-muted-foreground mt-1">Responds in ~3 hours</p>
            </div>
          </div>

          <div className="glass-panel rounded-lg p-6 flex items-start gap-4">
            <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-display text-xl text-foreground mb-1">Working Hours</h3>
              <p className="text-sm text-muted-foreground">Mon — Sat: 9:30 AM – 8:30 PM</p>
              <p className="text-sm text-muted-foreground">Sunday: By Appointment</p>
            </div>
          </div>

          {/* Map embed */}
          <div className="rounded-lg overflow-hidden h-64 glass-panel">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.6!2d73.9143!3d18.5642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMzJzUxLjEiTiA3M8KwNTQnNTEuNSJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Design Options Location"
            />
          </div>
        </motion.div>

        {/* Lead form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <form
            className="glass-panel rounded-lg p-8 space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const name = formData.get("name");
              const phone = formData.get("phone");
              const message = formData.get("message");
              const whatsappMsg = `Hi, I'm ${name}. ${message}. Contact: ${phone}`;
              window.open(`https://wa.me/918460402869?text=${encodeURIComponent(whatsappMsg)}`, "_blank");
            }}
          >
            <h3 className="text-display text-3xl text-foreground mb-2">Free Consultation</h3>
            <p className="text-sm text-muted-foreground mb-6">Share your requirements and we'll get back to you within 3 hours.</p>

            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block">Your Name</label>
              <input
                name="name"
                required
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block">Phone Number</label>
              <input
                name="phone"
                type="tel"
                required
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Your phone number"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block">
                <Mail className="w-3 h-3 inline mr-1" /> Email (Optional)
              </label>
              <input
                name="email"
                type="email"
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Your email"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block">Project Details</label>
              <textarea
                name="message"
                required
                rows={4}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                placeholder="Tell us about your project — type, size, budget range..."
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-lg gradient-accent text-primary-foreground font-semibold text-base hover:scale-[1.02] transition-transform duration-300"
            >
              Send via WhatsApp
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
