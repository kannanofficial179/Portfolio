import { motion } from 'framer-motion';

/* Fades and lifts its content the first time it scrolls into view. */
export default function Reveal({ as = 'div', className = '', children, ...props }) {
  const Tag = motion[as];
  return (
    <Tag
      className={`reveal ${className}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      {...props}
    >
      {children}
    </Tag>
  );
}
