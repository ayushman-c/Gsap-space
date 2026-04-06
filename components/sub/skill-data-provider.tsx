"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

type SkillDataProviderProps = {
  src: string;
  name: string;
  width: number;
  height: number;
  index: number;
};

export const SkillDataProvider = ({
  src,
  name,
  width,
  height,
  index,
}: SkillDataProviderProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const imageVariants = {
    hidden: { opacity: 0, y: 14, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  const animationDelay = 0.1;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      variants={imageVariants}
      animate={inView ? "visible" : "hidden"}
      custom={index}
      transition={{ delay: index * animationDelay }}
      whileHover={{ y: -6, scale: 1.04 }}
      className="premium-glass rounded-2xl p-4"
    >
      <Image
        src={`/skills/${src}`}
        width={width}
        height={height}
        alt={name}
        className="drop-shadow-[0_0_18px_rgba(146,128,255,0.35)]"
      />
    </motion.div>
  );
};
