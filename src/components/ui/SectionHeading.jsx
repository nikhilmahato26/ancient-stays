import { motion } from 'framer-motion';
import { fadeUp, stagger, viewport } from '../../utils/motion';

/**
 * Editorial section heading: eyebrow + title (left) with optional lead (right),
 * mirroring the reference layout rhythm.
 */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center';
  return (
    <motion.div
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={`flex flex-col gap-6 ${
        centered
          ? 'items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={`max-w-2xl ${centered ? 'mx-auto' : ''}`}>
        {eyebrow && (
          <motion.span variants={fadeUp} className="eyebrow">
            {eyebrow}
          </motion.span>
        )}
        <motion.h2
          variants={fadeUp}
          className="heading-lg mt-5 text-balance"
        >
          {title}
        </motion.h2>
      </div>
      {lead && (
        <motion.p
          variants={fadeUp}
          className={`lead ${centered ? 'max-w-xl' : 'max-w-sm md:text-right'}`}
        >
          {lead}
        </motion.p>
      )}
    </motion.div>
  );
}
