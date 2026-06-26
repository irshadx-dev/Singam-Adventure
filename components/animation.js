export const ease = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.95, ease } }
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } }
};

export const imageReveal = {
  hidden: { clipPath: "inset(16% 0 16% 0 round 24px)", opacity: 0, scale: 1.04 },
  show: {
    clipPath: "inset(0% 0 0% 0 round 24px)",
    opacity: 1,
    scale: 1,
    transition: { duration: 1.15, ease }
  }
};
