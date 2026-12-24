import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 16,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  const offset = Math.min(Math.max(y, 0), 18);

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 1, y: offset, x: 0 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.08, margin: '0px 0px -4% 0px' }}
      transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : Math.min(delay, 0.18), ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function MagneticLink({
  children,
  href,
  className = '',
}: {
  children: ReactNode;
  href: string;
  className?: string;
}) {
  return <a href={href} className={className}>{children}</a>;
}
