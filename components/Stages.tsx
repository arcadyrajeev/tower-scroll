"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";

const CARDS = [
  { title: "Plan", text: "Drawings, approvals and costing" },
  { title: "Foundation", text: "Soil, excavation and footings" },
  { title: "Structure", text: "Concrete and steel, floor by floor" },
  { title: "Handover", text: "Finishing, checks and keys" },
];

export default function Stages() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(CARDS.length - 1, Math.floor(p * CARDS.length)));
  });

  return (
    // Height sets how much scrolling each card gets.
    <section ref={ref} className="relative h-[500vh]">
      <div className="sticky top-0 flex h-svh flex-col justify-center px-5 md:px-12">
        <h2 className="heading text-4xl font-extrabold leading-none tracking-tight md:text-7xl">
          Four stages.
          <br />
          <span className="text-[#debb85]">One team.</span>
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-4 md:gap-5">
          {CARDS.map((card, i) => {
            const on = i === active;
            return (
              <div
                key={card.title}
                className={`min-h-52   border p-4 transition-colors duration-500 md:min-h-70 md:p-7 ${on ? "border-[#debb85] bg-[#debb85]" : "border-white/15 bg-[#13161d]"}`}
              >
                <div
                  className={`relative transition-colors duration-500 ${on ? "text-black" : "text-[#f5f2ea]"}`}
                >
                  <p
                    className={`heading text-5xl font-extrabold transition-colors duration-500 md:text-7xl ${on ? "text-black" : "text-[#debb85]"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="heading mt-6 text-xl font-bold md:mt-10 md:text-3xl">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm opacity-70 md:text-lg">
                    {card.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
