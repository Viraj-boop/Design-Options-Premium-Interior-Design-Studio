import { Phone, MessageCircle, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border section-padding py-16">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <h3 className="text-display text-3xl mb-4">
            <span className="gradient-text">Design</span> Options
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Premium interior design studio in Viman Nagar, Pune.
            Transforming spaces since 2009.
          </p>
        </div>

        <div>
          <h4 className="text-display text-xl text-foreground mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Interior Contracting</li>
            <li>Club House Interiors</li>
            <li>Apartment Design</li>
            <li>Kitchen Design</li>
            <li>Bedroom Interiors</li>
          </ul>
        </div>

        <div>
          <h4 className="text-display text-xl text-foreground mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-muted-foreground">
            <a href="tel:08460402869" className="flex items-center gap-2 hover:text-foreground transition-colors">
              <Phone className="w-4 h-4 text-primary" /> 084 6040 2869
            </a>
            <a href="https://wa.me/918460402869" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-foreground transition-colors">
              <MessageCircle className="w-4 h-4 text-primary" /> WhatsApp
            </a>
            <a href="https://maps.google.com/?q=Design+Options+Viman+Nagar+Pune" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-foreground transition-colors">
              <MapPin className="w-4 h-4 text-primary" /> Viman Nagar, Pune
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Design Options. All rights reserved.</p>
        <p>GSTIN: 27AZVPM7617B2ZZ</p>
      </div>
    </div>
  </footer>
);

export default Footer;
