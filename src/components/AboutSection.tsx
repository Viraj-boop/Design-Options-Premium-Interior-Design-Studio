import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 17, suffix: "+", label: "Years in Business" },
  { value: 231, suffix: "+", label: "Projects Completed" },
  { value: 4.4, suffix: "", label: "Customer Rating", isDecimal: true },
  { value: 63, suffix: "+", label: "Happy Clients" },
];

const CountUp = ({ target, isDecimal, suffix }: { target: number; isDecimal?: boolean; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="text-display text-5xl md:text-7xl gradient-text">
      {isDecimal ? count.toFixed(1) : Math.floor(count)}{suffix}
    </span>
  );
};

const milestones = [
  { year: "2009", text: "Founded in Pune with a vision to transform spaces" },
  { year: "2013", text: "Expanded to commercial & club house interiors" },
  { year: "2017", text: "Crossed 100+ residential projects across Pune" },
  { year: "2021", text: "Launched premium apartment design division" },
  { year: "2024", text: "17 years of excellence, 231+ projects delivered" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding overflow-hidden" ref={ref}>
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className="text-center"
          >
            <CountUp target={stat.value} isDecimal={stat.isDecimal} suffix={stat.suffix} />
            <p className="text-sm text-muted-foreground mt-2 tracking-wide uppercase">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Philosophy */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mb-24"
      >
        <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">Our Story</p>
        <h2 className="text-display text-5xl md:text-7xl text-foreground mb-8">
          Crafting <span className="gradient-text">Experiences</span>
        </h2>
        <div className="max-w-3xl">
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Since 2009, Design Options has been Pune's trusted name in interior transformation.
            Based in Viman Nagar, we believe every space has a story — and our job is to tell it
            through design that's both functional and extraordinary.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From intimate apartments to grand clubhouses, our approach blends modern aesthetics
            with timeless craftsmanship. We don't just decorate rooms — we engineer environments
            that elevate how you live, work, and feel.
          </p>
        </div>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />
        {milestones.map((m, i) => (
          <motion.div
            key={m.year}
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
            className={`relative flex items-center mb-12 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            <div className={`md:w-1/2 pl-12 md:pl-0 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
              <span className="text-display text-4xl gradient-text">{m.year}</span>
              <p className="text-muted-foreground mt-1">{m.text}</p>
            </div>
            <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full gradient-accent -translate-x-1/2 border-2 border-background" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
