"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  link: string;
};

export const ProjectCard = ({
  src,
  title,
  description,
  link,
}: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -10 }}
      className="group"
    >
      <Link
        href={link}
        target="_blank"
        rel="noreferrer noopener"
        className="premium-glass relative overflow-hidden rounded-2xl shadow-lg border border-[#2A0E61] transition-all duration-300 hover:shadow-[0_14px_40px_rgba(118,93,255,0.32)]"
      >
        <Image
          src={src}
          alt={title}
          width={1000}
          height={1000}
          className="w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />

        <div className="relative p-5">
          <h1 className="text-2xl font-semibold text-white heading-font">{title}</h1>
          <p className="mt-3 text-gray-300 leading-relaxed desc-font">{description}</p>
        </div>
      </Link>
    </motion.div>
  );
};
