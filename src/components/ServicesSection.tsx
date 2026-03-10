import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const services = [
  {
    title: "Interior Contracting",
    description:
      "Complete planning, design, and execution of interior renovations. From drywall installation and flooring to custom cabinetry — high-quality finishes and a cohesive look throughout.",
    image: "https://content.jdmagicbox.com/v2/comp/pune/s3/020pxx20.xx20.120831110223.e1s3/catalogue/design-options-vadgaon-sheri-pune-interior-designers-1pg5tnm.jpg?w=3840&q=75",
    tags: ["Renovation", "Construction", "Custom Builds"],
  },
  {
    title: "Club House Interiors",
    description:
      "Transforming clubhouses into inviting spaces that reflect each community's character. Modern trends meet timeless elements — cozy lounges, vibrant activity rooms, and elegant dining areas.",
    image: "https://content.jdmagicbox.com/comp/pune/s3/020pxx20.xx20.120831110223.e1s3/catalogue/design-options-kharadi-pune-residence-interior-designers-6blaeb1dh7.jpg?w=3840&q=75",
    tags: ["Commercial", "Community", "Lifestyle"],
  },
  {
    title: "Apartment Design",
    description:
      "Optimizing space, aesthetics, and functionality with personalized layouts. Minimalist, contemporary, or luxury themes with smart home integration and sustainable materials.",
    image: "https://content.jdmagicbox.com/comp/pune/s3/020pxx20.xx20.120831110223.e1s3/catalogue/design-options-kharadi-pune-residence-interior-designers-tsrsfji9wu.jpg?w=3840&q=75",
    tags: ["Residential", "Modern", "Space Planning"],
  },
  {
    title: "Kitchen Design",
    description:
      "Functional and stunning kitchen spaces with premium materials, efficient layouts, and contemporary aesthetics. Every detail crafted for daily living.",
    image: "https://content.jdmagicbox.com/comp/pune/s3/020pxx20.xx20.120831110223.e1s3/catalogue/design-options-kharadi-pune-residence-interior-designers-kcciyklk1b.jpg?w=3840&q=75",
    tags: ["Kitchen", "Modular", "Premium"],
  },
  {
    title: "Bedroom Interiors",
    description:
      "Creating serene, personalized retreats with custom wardrobes, ambient lighting, and curated material palettes that ensure comfort and elegance.",
    image: "https://content.jdmagicbox.com/comp/pune/s3/020pxx20.xx20.120831110223.e1s3/catalogue/design-options-kharadi-pune-residence-interior-designers-n8ki5vhrki.jpg?w=3840&q=75",
    tags: ["Bedroom", "Wardrobes", "Lighting"],
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onClick={() => setExpanded(!expanded)}
      className={`group relative overflow-hidden rounded-lg cursor-pointer hover-glow transition-all duration-500 ${
        expanded ? "md:col-span-2 md:row-span-2" : ""
      }`}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20 group-hover:via-background/60 transition-all duration-500" />
      </div>

      {/* Scanner effect */}
      <div className="scanner-line" />

      {/* Content */}
      <div className={`relative z-10 flex flex-col justify-end p-6 md:p-8 ${expanded ? "min-h-[500px]" : "min-h-[320px] md:min-h-[380px]"}`}>
        <div className="flex flex-wrap gap-2 mb-3">
          {service.tags.map((tag) => (
            <span key={tag} className="text-xs tracking-wider uppercase text-primary/80 font-medium">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-display text-3xl md:text-4xl text-foreground mb-2">
          {service.title}
        </h3>
        <p className={`text-muted-foreground text-sm leading-relaxed transition-all duration-300 ${expanded ? "max-h-40 opacity-100" : "max-h-0 opacity-0 md:max-h-20 md:opacity-100"}`}>
          {service.description}
        </p>
        {expanded && (
          <motion.a
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            href="tel:08460402869"
            className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-full gradient-accent text-primary-foreground font-semibold text-sm w-fit"
          >
            Book Consultation
          </motion.a>
        )}
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mb-16"
      >
        <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">What We Do</p>
        <h2 className="text-display text-5xl md:text-7xl text-foreground">
          Our <span className="gradient-text">Services</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {services.map((service, i) => (
          <ServiceCard key={service.title} service={service} index={i} />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
