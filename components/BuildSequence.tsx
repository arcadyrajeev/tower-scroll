"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

// Edit copy here. `from` and `to` are scroll progress, 0 to 1.
const STAGES = [
  {
    from: 0.1,
    to: 0.2,
    title: "It starts on paper",
    text: "Design and planning",
  },
  {
    from: 0.22,
    to: 0.38,
    title: "Then it meets the ground",
    text: "Site preparation and foundations",
  },
  {
    from: 0.42,
    to: 0.72,
    title: "Floor by floor",
    text: "Structure and engineering",
  },
  {
    from: 0.82,
    to: 1.0,
    title: "Built to stand",
    text: "Finishing and handover",
  },
];

// Put the client's real numbers here. `at` is the point in the build (0 to 1) where each one appears.
const STATS = [
  { at: 0.3, value: 15, suffix: "+", label: "Projects delivered" },
  { at: 0.52, value: 25, suffix: "", label: "Years building" },
  { at: 0.74, value: 10000, suffix: "L", label: "Sq ft built" },
];

export default function BuildSequence({ frames }: { frames: string[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const images = useRef<HTMLImageElement[]>([]);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.0005,
  });

  // Scroll is split in two: 0 to 0.72 plays the frames, 0.76 to 0.94 is the outro.
  const build = useTransform(smooth, [0, 0.72], [0, 1]);
  const outro = useTransform(smooth, [0.76, 0.94], [0, 1]);

  // Side by side on wide screens, stacked on phones.
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const scale = useTransform(outro, [0, 1], [1, wide ? 0.52 : 0.8]);
  const x = useTransform(outro, [0, 1], ["0%", wide ? "22%" : "0%"]);
  const y = useTransform(outro, [0, 1], ["0%", wide ? "0%" : "-24%"]);
  const captionsOpacity = useTransform(outro, [0, 0.35], [1, 0]);
  const textOpacity = useTransform(outro, [0.45, 1], [0, 1]);
  // Text slides in from the left on desktop and up from the bottom on phones.
  const textX = useTransform(outro, [0.45, 1], [wide ? -60 : 0, 0]);
  const textY = useTransform(outro, [0.45, 1], [wide ? 0 : 40, 0]);
  const textVisibility = useTransform(outro, (v) =>
    v > 0.45 ? "visible" : "hidden",
  );

  // The hero slides up and off the screen as scrolling starts.
  const heroY = useTransform(build, [0, 0.1], ["0%", "-100%"]);
  const scrollPromptOpacity = useTransform(build, [0, 0.03], [1, 0]);

  const draw = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const list = images.current;
    if (!canvas || !ctx || !list.length) return;

    const position = Math.min(Math.max(progress, 0), 1) * (list.length - 1);
    const index = Math.floor(position);
    const blend = position - index;
    const { width, height } = canvas;

    // Landscape screens fill the frame. Portrait phones zoom only a little, so the tower is not cropped away.
    const paint = (img: HTMLImageElement | undefined, alpha: number) => {
      if (!img?.complete || !img.naturalWidth) return;
      const cover = Math.max(
        width / img.naturalWidth,
        height / img.naturalHeight,
      );
      const contain = Math.min(
        width / img.naturalWidth,
        height / img.naturalHeight,
      );
      const scale = width >= height ? cover : Math.min(cover, contain * 1.6);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
    };

    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, width, height);
    paint(list[index], 1);
    // Hold each frame, then dissolve quickly: a long crossfade looks like double vision.
    const fade = Math.min(Math.max((blend - 0.35) / 0.3, 0), 1);
    if (fade > 0) paint(list[index + 1], fade);
  }, []);

  useEffect(() => {
    images.current = frames.map((src) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        draw(build.get());
      };
      img.src = src;
      return img;
    });
    return () => {
      images.current.forEach((img) => (img.onload = img.onerror = null));
    };
  }, [frames, draw, build]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      draw(build.get());
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [draw, build, reduced]);

  useMotionValueEvent(build, "change", draw);

  if (!frames.length)
    return <p className="p-10">Add your frames to public/frames.</p>;

  if (reduced) {
    return (
      <section className="relative h-svh">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={frames[frames.length - 1]}
          alt="The finished tower"
          className="h-full w-full object-cover"
        />
        <h1 className="absolute bottom-10 left-6 text-4xl font-semibold drop-shadow-lg">
          From blueprint to skyline.
        </h1>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative h-[800vh] ">
      <div className="sticky top-15 h-[90vh] ">
        <motion.div
          style={{ scale, x, y }}
          className="absolute inset-0 overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            className="h-full w-full"
            role="img"
            aria-label="A tower being built from blueprint to finished building"
          />
          <motion.div
            style={{ opacity: captionsOpacity }}
            className="absolute inset-0"
          >
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/80 to-transparent" />
            <Hero
              y={heroY}
              image={frames[0]}
              wide={wide}
              promptOpacity={scrollPromptOpacity}
            />
            <div className="absolute inset-x-4 top-4 grid grid-cols-3 gap-2 md:inset-x-auto md:right-8 md:top-8 md:w-80 md:grid-cols-1 md:gap-4">
              {STATS.map((stat) => (
                <Stat key={stat.label} stat={stat} progress={build} />
              ))}
            </div>
            {STAGES.map((stage, i) => (
              <Caption
                key={stage.title}
                stage={stage}
                progress={build}
                first={false}
                last={i === STAGES.length - 1}
              />
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{
            opacity: textOpacity,
            x: textX,
            y: textY,
            visibility: textVisibility,
          }}
          className="absolute inset-x-0 bottom-0 top-[50%] flex flex-col justify-start px-6 md:inset-y-0 md:right-10 md:w-[44vw] md:justify-center md:px-10"
        >
          <p className="text-sm uppercase tracking-[0.25em] text-[#debb85]">
            From blueprint to skyline
          </p>
          <h2 className="mt-3 text-3xl font-semibold heading tracking-tight md:text-7xl">
            We build what you imagine.
          </h2>
          <p className="mt-3 max-w-md text-white/70 md:mt-4 md:text-lg">
            Planning, foundations, structure and finishing, handled by one team.
          </p>
          <a
            href="mailto:hello@example.com"
            className="mt-5 inline-block self-start md:mt-6 bg-[#debb85] px-7 py-3 font-medium text-black"
          >
            Start your project
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// Blurred frame behind, the same frame sharp inside the letters.

function Hero({
  y,
  image,
  wide,
  promptOpacity,
}: {
  y: MotionValue<string>;
  image: string;
  wide: boolean;
  promptOpacity: MotionValue<number>;
}) {
  const word = {
    x: "50%",
    y: wide ? "90%" : "80%",
    textAnchor: "middle" as const,
    textLength: "92%",
    lengthAdjust: "spacingAndGlyphs" as const,
    fontWeight: 900,
    className: "heading text-[36vw] md:text-[min(33vw,66vh)]",
  };

  return (
    <>
      <motion.div
        style={{ y }}
        className="pointer-events-none h-[80vh] absolute inset-0 overflow-hidden"
      >
        <h1 className="sr-only">From blueprint to built</h1>
        {/* Blurred translucent backdrop with BUILT cutout */}
        <div
          className="absolute inset-0  backdrop-blur-sm"
          style={{
            mask: "url(#built-cutout)",
            WebkitMask: "url(#built-cutout)",
          }}
        />

        <svg
          aria-hidden
          className="absolute inset-0  h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            {/* White = visible overlay, black = transparent cutout */}
            <mask
              id="built-cutout"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="100%"
              height="100%"
              style={{ maskType: "luminance" }}
            >
              <rect width="100%" height="100%" fill="white" />

              <text {...word} fill="#1d1c1c">
                BUILT
              </text>
            </mask>
          </defs>

          {/* Translucent backdrop with transparent letters */}
          <rect
            width="100%"
            height="100%"
            fill="#090909"
            fillOpacity="0.70"
            mask="url(#built-cutout)"
          />

          {/* Optional subtle letter outline */}
          <text
            {...word}
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          >
            BUILT
          </text>

          <text
            x="50%"
            y={wide ? "24%" : "40%"}
            textAnchor="middle"
            fill="#ece8e1"
            className="heading text-[7vw] font-light uppercase md:text-[4vw]"
          >
            From blueprint to
          </text>
        </svg>
      </motion.div>
      <motion.p
        style={{ opacity: promptOpacity }}
        className="absolute inset-x-0 bottom-8 text-center text-sm uppercase tracking-[0.3em] text-white/80"
      >
        Scroll to build ↓
      </motion.p>
    </>
  );
}

function Stat({
  stat,
  progress,
}: {
  stat: (typeof STATS)[number];
  progress: MotionValue<number>;
}) {
  const range = [stat.at, stat.at + 0.08];
  const opacity = useTransform(progress, range, [0, 1]);
  const x = useTransform(progress, range, [40, 0]);
  const number = useTransform(
    progress,
    [stat.at, stat.at + 0.14],
    [0, stat.value],
  );
  const text = useTransform(
    number,
    (n) => `${String(Math.round(n)).padStart(2, "0")}${stat.suffix}`,
  );

  return (
    <motion.div
      style={{ opacity, x }}
      className=" border w-[30vw] border-white/20 bg-black/50 backdrop-blur-lg p-5 md:p-6"
    >
      <motion.p className="heading text-2xl  text-stone-200 md:text-[5vw]">
        {text}
      </motion.p>
      <p className="mt-1 text-sm text-[#debb85] heading  md:text-sm">
        {stat.label}
      </p>
    </motion.div>
  );
}

function Caption({
  stage,
  progress,
  first,
  last,
}: {
  stage: (typeof STAGES)[number];
  progress: MotionValue<number>;
  first: boolean;
  last: boolean;
}) {
  const { from, to } = stage;
  const points = [from, from + 0.04, to - 0.04, to];
  const opacity = useTransform(progress, points, [
    first ? 1 : 0,
    1,
    1,
    last ? 1 : 0,
  ]);
  const y = useTransform(progress, points, [
    first ? 0 : 30,
    0,
    0,
    last ? 0 : -30,
  ]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute bottom-12 left-6 right-6 md:left-16 "
    >
      <p className="text-sm uppercase font-medium heading tracking-[0.25em] text-[#debb85]">
        {stage.text}
      </p>
      <h2 className="mt-2 text-4xl font-medium heading tracking-tight md:text-[7vw]">
        {stage.title}
      </h2>
    </motion.div>
  );
}
