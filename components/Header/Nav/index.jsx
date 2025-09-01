"use client";

import { links, footerLinks } from "./data";
import styles from "./style.module.scss";
import { motion } from "framer-motion";

const perspective = {
  initial: {
    opacity: 0,
    rotateX: 90,
    translateY: 80,
    translateX: -20,
  },
  animate: (index) => ({
    opacity: 1,
    rotateX: 0,
    translateY: 0,
    translateX: 0,
    transition: {
      duration: 0.65,
      delay: 0.5 + index * 0.1,
      ease: [0.215, 0.61, 0.355, 1],
      opacity: { duration: 0.35, delay: 0.5 + index * 0.1 },
    },
  }),
  exit: {
    opacity: 0,
    transition: { duration: 0.5, type: "linear", ease: [0.76, 0, 0.24, 1] },
  },
};

const slideIn = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.75 + index * 0.1,
      ease: [0.215, 0.61, 0.355, 1],
    },
  }),
  exit: {
    opacity: 0,
    transition: { duration: 0.5, type: "linear", ease: [0.76, 0, 0.24, 1] },
  },
};

export default function Index() {
  return (
    <div className={styles.nav}>
      <div className={styles.body}>
        {links.map((link, index) => {
          return (
            <div key={`b_${index}`} className={styles.linkContainer}>
              <motion.div
                custom={index}
                variants={perspective}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <a href={link.href}>{link.title}</a>
              </motion.div>
            </div>
          );
        })}
      </div>

      <div className={styles.footer}>
        {footerLinks.map((link, index) => {
          return (
            <motion.a
              key={`f_${index}`}
              custom={index}
              variants={slideIn}
              initial="initial"
              animate="animate"
              exit="exit"
              href={link.href}
            >
              {link.title}
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}
