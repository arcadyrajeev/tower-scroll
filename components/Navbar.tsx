"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 20));

  return (
    <header className={`fixed inset-x-0 top-0 z-50  }`}>
      <nav className="flex h-16 items-center justify-between px-5 text-[#f5f2ea]  md:px-12">
        <a href="#top" className="heading text-xl font-extrabold md:text-2xl">
          MASON<span className="text-[#debb85] font-normal">ATELIER</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#debb85]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className=" bg-[#debb85] px-6 py-3 heading font-bold text-sm text-black"
          >
            GET A QUOTE
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative h-10 w-10 md:hidden"
        >
          <span
            className={`absolute left-2 h-0.5 w-6 bg-current transition-all ${open ? "top-5 rotate-45" : "top-4"}`}
          />
          <span
            className={`absolute left-2 h-0.5 w-6 bg-current transition-all ${open ? "top-5 -rotate-45" : "top-6"}`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-5 px-5 pb-6 text-lg text-[#f5f2ea]">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="bg-[#debb85] py-3 text-center font-medium text-black"
              >
                Get a quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
