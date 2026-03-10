import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const images = [
  { src: "https://content.jdmagicbox.com/v2/comp/pune/s3/020pxx20.xx20.120831110223.e1s3/catalogue/design-options-vadgaon-sheri-pune-interior-designers-1pg5tnm.jpg?w=3840&q=75", alt: "Modern showroom", category: "Hall" },
  { src: "https://content.jdmagicbox.com/comp/pune/s3/020pxx20.xx20.120831110223.e1s3/catalogue/design-options-kharadi-pune-residence-interior-designers-tsrsfji9wu.jpg?w=3840&q=75", alt: "Wooden wardrobe", category: "Bedroom" },
  { src: "https://content.jdmagicbox.com/comp/pune/s3/020pxx20.xx20.120831110223.e1s3/catalogue/design-options-kharadi-pune-residence-interior-designers-kcciyklk1b.jpg?w=3840&q=75", alt: "Custom door design", category: "Hall" },
  { src: "https://content.jdmagicbox.com/comp/pune/s3/020pxx20.xx20.120831110223.e1s3/catalogue/design-options-kharadi-pune-residence-interior-designers-6blaeb1dh7.jpg?w=3840&q=75", alt: "Living room sofa", category: "Hall" },
  { src: "https://content.jdmagicbox.com/comp/pune/s3/020pxx20.xx20.120831110223.e1s3/catalogue/design-options-kharadi-pune-residence-interior-designers-n8ki5vhrki.jpg?w=3840&q=75", alt: "Wall decor", category: "Hall" },
];

const heights = ["h-64", "h-80", "h-72", "h-96", "h-64"];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mb-16"
      >
        <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">Portfolio</p>
        <h2 className="text-display text-5xl md:text-7xl text-foreground">
          Our <span className="gradient-text">Work</span>
        </h2>
        <p className="text-muted-foreground mt-4 max-w-lg">
          231+ photos across bedrooms, kitchens, halls, and bathrooms — a glimpse into our craft.
        </p>
      </motion.div>

      {/* Masonry grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className={`break-inside-avoid group relative overflow-hidden rounded-lg cursor-pointer ${heights[i % heights.length]}`}
            onClick={() => setSelected(i)}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-all duration-500 flex items-end p-4">
              <span className="text-display text-lg text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                {img.category}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl flex items-center justify-center p-8 cursor-pointer"
          onClick={() => setSelected(null)}
        >
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            src={images[selected].src}
            alt={images[selected].alt}
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </motion.div>
      )}
    </section>
  );
};

export default GallerySection;
