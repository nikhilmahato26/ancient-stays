import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { SITE } from '../../data/site';

// Floating WhatsApp action button.
export default function WhatsAppFab() {
  return (
    <motion.a
      href={SITE.whatsapp}
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 300, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift"
    >
      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]/50" />
      <MessageCircle className="relative h-7 w-7" />
    </motion.a>
  );
}
