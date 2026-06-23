import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { stagger, fadeUp, viewport } from '../../utils/motion';
import { GALLERY } from '../../data/packages';

// Pinterest masonry gallery with hover zoom.
export default function Gallery() {
  return (
    <section className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Moments & memories"
          title="A glimpse of Kerala"
          lead="Real frames from real Ancient Stays journeys — the views you'll soon call your own."
        />

        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-10 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4"
        >
          {GALLERY.map((g) => (
            <motion.figure
              key={g.id}
              variants={fadeUp}
              className="group relative block break-inside-avoid overflow-hidden rounded-3xl"
            >
              <img
                src={g.src}
                alt="Kerala travel photography"
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  g.tall ? 'h-72' : 'h-52'
                }`}
              />
              <div className="absolute inset-0 bg-forest-900/0 transition-colors duration-500 group-hover:bg-forest-900/20" />
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
