"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const pillars = [
  {
    label: "Pecuária",
    sub: "Manejo e saúde animal de alta performance",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <ellipse cx="24" cy="18" rx="14" ry="10" stroke="#E2A88D" strokeWidth="1.5" />
        <path d="M10 18 Q8 30 14 36 M38 18 Q40 30 34 36" stroke="#E2A88D" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M18 36 L16 44 M30 36 L32 44" stroke="#E2A88D" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="19" cy="15" r="2" fill="#E2A88D" opacity="0.5" />
      </svg>
    ),
  },
  {
    label: "Gestão",
    sub: "Tecnologia e dados para decisões precisas",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="8" y="8" width="32" height="32" rx="4" stroke="#E2A88D" strokeWidth="1.5" />
        <path d="M14 28 L20 20 L26 24 L34 14" stroke="#E2A88D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="34" cy="14" r="2" fill="#E2A88D" />
      </svg>
    ),
  },
  {
    label: "Nutrição",
    sub: "Protocolos alimentares que maximizam ganho",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M24 8 C14 8 8 16 8 24 C8 34 16 42 24 42 C32 42 40 34 40 24 C40 16 34 8 24 8Z" stroke="#E2A88D" strokeWidth="1.5" />
        <path d="M24 8 C24 8 20 18 24 24 C28 30 24 42 24 42" stroke="#E2A88D" strokeWidth="1" strokeDasharray="2 3" />
        <path d="M14 20 Q24 26 34 20" stroke="#E2A88D" strokeWidth="1" />
      </svg>
    ),
  },
];

export default function Slogan() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-28 bg-[#18181B] overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(75,29,40,0.4) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-[#E2A88D] mb-4 block">
            O Método
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
            Três pilares.{" "}
            <span className="italic text-gradient">Um resultado.</span>
          </h2>
        </motion.div>

        {/* Pillars + connector animation */}
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-0">
          {pillars.map((pillar, i) => (
            <div key={i} className="flex items-center">
              {/* Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className="group relative flex flex-col items-center text-center px-10 py-10 rounded-2xl glass hover:border-[#E2A88D]/30 transition-all duration-500"
                style={{ minWidth: 220 }}
              >
                <motion.div
                  className="mb-5 p-4 rounded-full"
                  style={{ background: "rgba(226,168,141,0.08)" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {pillar.icon}
                </motion.div>
                <h3 className="font-serif text-3xl text-white mb-2">{pillar.label}</h3>
                <p className="font-sans text-sm text-white/50 leading-relaxed">{pillar.sub}</p>
              </motion.div>

              {/* Connector */}
              {i < pillars.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={inView ? { scaleX: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.2 }}
                  className="hidden md:flex items-center px-4"
                  style={{ originX: 0 }}
                >
                  <div className="flex items-center gap-1">
                    <div className="w-8 h-px bg-[#E2A88D]/40" />
                    <span className="font-sans text-[#E2A88D] text-2xl font-light">+</span>
                    <div className="w-8 h-px bg-[#E2A88D]/40" />
                  </div>
                </motion.div>
              )}
            </div>
          ))}

          {/* = Result */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="hidden md:flex items-center gap-4 ml-4"
          >
            <div className="flex items-center gap-1">
              <div className="w-8 h-px bg-[#E2A88D]/40" />
              <span className="font-sans text-[#E2A88D] text-2xl font-light">=</span>
              <div className="w-8 h-px bg-[#E2A88D]/40" />
            </div>
            <motion.div
              className="relative px-8 py-6 rounded-2xl text-center"
              style={{ background: "linear-gradient(135deg, #4B1D28, #2d1018)" }}
              animate={{ boxShadow: ["0 0 20px rgba(226,168,141,0.1)", "0 0 50px rgba(226,168,141,0.3)", "0 0 20px rgba(226,168,141,0.1)"] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <p className="font-serif italic text-3xl text-gradient">Lucratividade</p>
              <p className="font-sans text-xs text-white/40 mt-1 tracking-widest uppercase">No campo</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Mobile result */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="md:hidden mt-10 text-center"
        >
          <span className="font-sans text-[#E2A88D] text-3xl">=</span>
          <div className="mt-4 inline-block px-10 py-6 rounded-2xl"
            style={{ background: "linear-gradient(135deg, #4B1D28, #2d1018)" }}>
            <p className="font-serif italic text-4xl text-gradient">Lucratividade</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
