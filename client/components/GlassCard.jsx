import { motion } from "framer-motion";

export default function GlassCard({ as:Comp='div', className='', children, ...props }) {
  return (
    <motion.div
      initial={{ y: 12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl shadow-red-500/10 rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
