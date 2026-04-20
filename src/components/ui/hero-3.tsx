"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedMarqueeHeroProps {
  tagline: string;
  title: React.ReactNode;
  description: string;
  ctaText: string;
  ctaHref?: string;
  images: string[];
  className?: string;
}

const ActionButton = ({ children, href }: { children: React.ReactNode; href?: string }) => (
  <a
    href={href || "#"}
    target={href?.startsWith("http") ? "_blank" : undefined}
    rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:scale-105 active:scale-95"
  >
    {children}
  </a>
);

export const AnimatedMarqueeHero: React.FC<AnimatedMarqueeHeroProps> = ({
  tagline,
  title,
  description,
  ctaText,
  ctaHref,
  images,
  className,
}) => {
  const FADE_IN_ANIMATION_VARIANTS = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 20 } },
  };

  const duplicatedImages = [...images, ...images];

  // Generate stable random rotations for each image
  const imageRotations = React.useMemo(
    () => duplicatedImages.map((_, i) => {
      const seed = (i * 7 + 3) % 13;
      return (seed - 6) * 1.5;
    }),
    [duplicatedImages.length]
  );


  return (
    <section className={cn("relative w-full overflow-hidden bg-background pt-24 pb-0", className)}>
      <motion.div
        className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center"
        initial="hidden"
        animate="show"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.15 }}
      >
        {/* Tagline */}
        <motion.p
          className="text-sm font-semibold uppercase tracking-widest text-primary"
          variants={FADE_IN_ANIMATION_VARIANTS}
        >
          {tagline}
        </motion.p>

        {/* Main Title */}
        <motion.h1
          className="text-[2.75rem] md:text-7xl lg:text-8xl font-black leading-[1.1] md:leading-[0.95] tracking-tighter text-foreground"
          variants={FADE_IN_ANIMATION_VARIANTS}
        >
          {typeof title === "string" ? (
            title.split(" ").map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-[0.25em]"
                variants={FADE_IN_ANIMATION_VARIANTS}
              >
                {word}{" "}
              </motion.span>
            ))
          ) : (
            title
          )}
        </motion.h1>

        {/* Description */}
        <motion.p
          className="max-w-md md:max-w-lg text-base md:text-lg text-muted-foreground leading-relaxed"
          variants={FADE_IN_ANIMATION_VARIANTS}
        >
          {description}
        </motion.p>

        {/* Call to Action Button */}
        <motion.div variants={FADE_IN_ANIMATION_VARIANTS}>
          <ActionButton href={ctaHref}>{ctaText}</ActionButton>
        </motion.div>
      </motion.div>

      {/* Animated Image Marquee */}
      <div className="relative mt-16 w-full overflow-x-hidden overflow-y-visible py-12 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          className="flex w-max gap-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {duplicatedImages.map((src, index) => (
            <div
              key={index}
              className="relative h-48 w-72 md:h-64 md:w-96 flex-shrink-0 overflow-hidden rounded-2xl shadow-lg"
              style={{ transform: `rotate(${imageRotations[index]}deg)` }}
            >
              <img
                src={src}
                alt=""
                className="h-full w-full object-cover"
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
                width={384}
                height={256}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
