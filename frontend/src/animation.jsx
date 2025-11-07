import { easeIn, easeInOut, stagger } from "framer-motion";

export const textAnim = {
  hidden: {
    opacity: 0,
    y: 100,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1 },
  },
};
export const textAnimRev = {
  hidden: {
    opacity: 0,
    x: -100,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 1 },
  },
};

export const glow = {
  hidden: {
    opacity: 0,
    y: 100,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, delayChildren: stagger(0.5) },
  },
};

export const bounce = {
  hidden: {
    opacity: 0,
    x: 100,
    rotate: 90,
  },
  show: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 1, easeIn },
  },
};
//left right
export const left = {
  hidden: {
    opacity: 0,
    x: -200,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8 },
  },
};
export const buttom = {
  hidden: {
    opacity: 0,
    y: 100,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1 },
  },
};
export const right = {
  hidden: {
    opacity: 0,
    x: 100,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 1 },
  },
};

export const rotate = {
  hidden: {
    opacity: 1,
  },
  show: {
    rotate: 360,
    transition: {
      duration: 1,
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop",
      delayChildren: stagger(0.4),
    },
  },
};
export const rotateRev = {
  hidden: {
    opacity: 1,
  },
  show: {
    rotate: -360,
    transition: {
      duration: 2,
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop",
    },
  },
};
