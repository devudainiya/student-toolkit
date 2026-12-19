import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, type Variants } from 'motion/react';

/**
 * Small scroll-animation toolkit for the homepage (built on the `motion` library).
 * Wrap the page in <MotionConfig reducedMotion="user"> so visitors who ask their device
 * for less motion get no movement.
 */
const EASE = [0.22, 1, 0.36, 1] as const;

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** Parent: reveals its <StaggerItem> children one after another when scrolled into view. */
export const Stagger: React.FC<{ children: React.ReactNode; className?: string; gap?: number }> = ({ children, className, gap = 0.08 }) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '-80px' }}
    variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
  >
    {children}
  </motion.div>
);

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <motion.div variants={itemVariants} className={className}>
    {children}
  </motion.div>
);

/** A single block that fades up when scrolled into view. */
export const Reveal: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '-60px' }}
    variants={itemVariants}
  >
    {children}
  </motion.div>
);

/** Thin progress bar at the top of the window that fills as you scroll the page. */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed top-0 inset-x-0 h-1 origin-left bg-[#FFC42E] z-[60]" />;
};

/**
 * Scroll-pinned horizontal showcase: on screens ≥ 768px the section sticks to the screen and
 * the row of cards slides sideways as you scroll down. On phones it is a normal swipeable row.
 */
export const HorizontalShowcase: React.FC<{ header: React.ReactNode; children: React.ReactNode }> = ({ header, children }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (track) setShift(Math.max(0, track.scrollWidth - window.innerWidth + 64));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [children]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -shift]);

  return (
    <>
      {/* Phones: simple swipeable row */}
      <div className="md:hidden max-w-7xl mx-auto px-4 space-y-4">
        {header}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4">
          {React.Children.map(children, (c) => (
            <div className="snap-start shrink-0 w-[82%]">{c}</div>
          ))}
        </div>
      </div>

      {/* Tablets and desktops: pinned, scroll-driven */}
      <div ref={sectionRef} className="hidden md:block relative" style={{ height: `${60 + Math.min(shift / 7, 130)}vh` }}>
        <div className="sticky top-24 h-[calc(100vh-7rem)] flex flex-col justify-center gap-8 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 w-full">{header}</div>
          <motion.div ref={trackRef} style={{ x }} className="flex gap-6 pl-[max(1rem,calc((100vw-80rem)/2+1rem))] pr-8 w-max">
            {React.Children.map(children, (c) => (
              <div className="w-[22rem] shrink-0">{c}</div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
};
