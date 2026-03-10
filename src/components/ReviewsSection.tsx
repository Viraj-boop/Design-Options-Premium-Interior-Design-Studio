import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const reviews = [
  { name: "Priya M.", rating: 5, text: "Absolutely transformed our 3BHK apartment. The attention to detail was incredible — from the custom wardrobes to the living room layout. Highly recommend Design Options!", date: "2024" },
  { name: "Rahul S.", rating: 5, text: "Professional team, delivered on time and within budget. Our club house looks stunning. The design team understood our vision perfectly.", date: "2024" },
  { name: "Sneha K.", rating: 4, text: "Great experience with the kitchen redesign. Modern, functional and beautiful. The modular storage solutions are a game changer.", date: "2023" },
  { name: "Amit D.", rating: 5, text: "Working with Design Options for our office space was a pleasure. Clean, contemporary design with excellent material quality. Will work with them again.", date: "2023" },
  { name: "Meera R.", rating: 4, text: "Loved the bedroom interior work. The lighting design and wardrobe customization exceeded our expectations. Very professional team.", date: "2023" },
];

const RatingDashes = ({ rating }: { rating: number }) => (
  <div className="flex gap-1.5">
    {[...Array(5)].map((_, i) => (
      <div
        key={i}
        className={`h-0.5 w-6 rounded-full ${i < rating ? "gradient-accent" : "bg-muted"}`}
      />
    ))}
  </div>
);

const ReviewsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="reviews" className="section-padding overflow-hidden" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mb-16"
      >
        <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">Testimonials</p>
        <h2 className="text-display text-5xl md:text-7xl text-foreground">
          Client <span className="gradient-text">Reviews</span>
        </h2>
      </motion.div>

      {/* Horizontal scroll */}
      <div className="flex gap-6 overflow-x-auto pb-6 -mx-6 px-6 snap-x snap-mandatory scrollbar-hide">
        {reviews.map((review, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="glass-panel rounded-lg p-8 min-w-[320px] md:min-w-[400px] flex-shrink-0 snap-start"
          >
            <RatingDashes rating={review.rating} />
            <p className="text-foreground mt-6 mb-6 text-sm leading-relaxed">
              "{review.text}"
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">{review.name}</p>
                <p className="text-xs text-muted-foreground">{review.date}</p>
              </div>
              <span className="text-display text-2xl gradient-text">{review.rating}.0</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSection;
