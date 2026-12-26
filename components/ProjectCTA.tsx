"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ProjectCTAProps {
  backgroundImage?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function ProjectCTA({
  backgroundImage = "/images/architecture-cta.png",
  title = "Have a plot?",
  description = "Every great development starts with the right vision. Tell us about your land and let's explore what's possible.",
  buttonText = "Start your project",
  buttonHref = "/contact",
}: ProjectCTAProps) {
  const reduceMotion = useReducedMotion();

  const transition = {
    duration: reduceMotion ? 0 : 0.8,
    ease: "easeOut" as const,
  };

  return (
    <section className="relative isolate min-h-[580px] w-full overflow-hidden bg-[#151a18] md:min-h-[680px]">
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <img
          src={backgroundImage}
          alt="Architectural development"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Image overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080b0b] via-[#080b0b]/85 to-[#080b0b]/15" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080b0b]/60 via-transparent to-[#080b0b]/20" />

      {/* Architectural graphic */}
      <div className="pointer-events-none absolute right-[8%] top-1/2 hidden -translate-y-1/2 lg:block">
        <motion.div
          initial={{ opacity: 0, rotate: -12, scale: 0.9 }}
          whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ ...transition, delay: 0.2 }}
          className="relative h-[350px] w-[350px] border border-white/20"
        >
          <div className="absolute inset-8 border border-white/15" />
          <div className="absolute inset-16 border border-white/10" />

          <div className="absolute left-1/2 top-0 h-full border-l border-white/15" />
          <div className="absolute left-0 top-1/2 w-full border-t border-white/15" />

          <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 bg-[#debb85]" />

          <span className="absolute -right-16 top-0 text-[9px] tracking-[0.2em] text-white/50">
            DEVELOPMENT
          </span>

          <span className="absolute -bottom-8 left-0 text-[9px] tracking-[0.2em] text-white/50">
            BUILT AROUND YOUR VISION
          </span>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="mx-auto flex min-h-[580px] max-w-[1600px] items-center px-6 py-24 md:min-h-[680px] md:px-14 lg:px-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0, y: reduceMotion ? 0 : 35 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.15,
              },
            },
          }}
          className="relative z-10 max-w-2xl"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition },
            }}
            className="mb-9 flex items-center gap-4"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#debb85] md:text-xs">
              Your next development starts here
            </span>
          </motion.div>

          <motion.h2
            variants={{
              hidden: { opacity: 0, y: reduceMotion ? 0 : 25 },
              visible: { opacity: 1, y: 0, transition },
            }}
            className="text-5xl font-medium heading leading-[1.08] tracking-tight text-white md:text-7xl lg:text-[88px]"
          >
            {title}
            <br />
            <span className="text-[#debb85]">Let's build on it.</span>
          </motion.h2>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
              visible: { opacity: 1, y: 0, transition },
            }}
            className="mt-8 max-w-[480px] text-sm leading-7 text-white/65 md:text-base md:leading-8"
          >
            {description}
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: reduceMotion ? 0 : 15 },
              visible: { opacity: 1, y: 0, transition },
            }}
            className="mt-10"
          >
            <motion.a
              href={buttonHref}
              whileHover={reduceMotion ? undefined : { scale: 1.04 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              className="group inline-flex heading items-center gap-12 bg-[#debb85] px-8 py-5 text-base font-bold text-black transition-colors hover:bg-[#ffd04d]"
            >
              {buttonText}

              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
