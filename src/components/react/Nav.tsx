"use client";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Método", href: "#metodo" },
  { label: "EquiCore", href: "#equicore" },
  { label: "Livro", href: "#livro" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(24,24,27,0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(226,168,141,0.08)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <img src="/logo2.png" alt="Sabrina Santos" className="h-16 md:h-32 w-auto" />
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-sans text-xs tracking-widest uppercase text-white/50 hover:text-[#E2A88D] transition-colors duration-300"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contato"
              className="font-sans text-xs tracking-widest uppercase px-5 py-2.5 rounded-full border border-[#E2A88D]/40 text-[#E2A88D] hover:bg-[#E2A88D] hover:text-[#18181B] transition-all duration-300"
            >
              Fale Comigo
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white/60 hover:text-[#E2A88D] transition-colors"
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <motion.div
        initial={false}
        animate={{ x: open ? "0%" : "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 35 }}
        className="fixed inset-y-0 right-0 w-72 z-40 md:hidden"
        style={{ background: "#18181B", borderLeft: "1px solid rgba(226,168,141,0.1)" }}
      >
        <div className="flex flex-col gap-2 pt-24 px-8">
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              initial={{ x: 20, opacity: 0 }}
              animate={open ? { x: 0, opacity: 1 } : { x: 20, opacity: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setOpen(false)}
              className="font-serif text-2xl text-white/70 hover:text-[#E2A88D] transition-colors duration-300 py-3 border-b border-white/5"
            >
              {l.label}
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Backdrop */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 md:hidden bg-black/50"
        />
      )}
    </>
  );
}
