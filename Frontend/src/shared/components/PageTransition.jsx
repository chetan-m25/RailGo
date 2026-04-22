import { motion } from "framer-motion";

/**
 * Adds a smooth fade + slight upward animation when page loads and exits.
 * Optimized so animation runs only when needed (better performance).
 */
const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 8 },
};

const pageTransition = {
  duration: 0.2,
  ease: [0.25, 0.1, 0.25, 1], // cubic-bezier (smoother than easeOut)
};

const PageTransition = ({ children, className = "" }) => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
