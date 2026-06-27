"use client";
import { motion } from "framer-motion";

function HorseSVG() {
  return (
    <svg viewBox="0 0 120 140" fill="none" className="w-24 h-28 opacity-70" aria-label="Silhueta de cavalo">
      {/* Horse head silhouette - stylized and minimal */}
      <path
        d="M60 20
           C 55 15, 45 12, 40 18
           C 35 24, 36 32, 38 36
           C 34 40, 28 48, 30 58
           C 32 66, 42 70, 50 68
           C 54 74, 52 82, 48 88
           C 44 92, 40 90, 36 92
           C 32 94, 30 100, 34 102
           C 38 104, 46 100, 52 96
           C 56 92, 60 84, 62 76
           C 66 70, 74 68, 78 62
           C 82 56, 80 46, 76 40
           C 80 34, 82 24, 78 18
           C 74 14, 68 12, 64 16
           Z"
        fill="#E2A88D"
        opacity="0.9"
      />
      {/* Eye */}
      <circle cx="46" cy="30" r="3" fill="#18181B" />
      <circle cx="46" cy="30" r="1.5" fill="#4B1D28" />
      {/* Nostril */}
      <ellipse cx="40" cy="52" rx="3" ry="2" fill="#18181B" opacity="0.5" />
      {/* Ear detail */}
      <path d="M62 16 L65 8 L68 16" stroke="#18181B" strokeWidth="1" fill="#E2A88D" />
      {/* Mane hint */}
      <path d="M72 22 Q76 30 74 40 Q72 48 70 54" stroke="#C47B5A" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function OxSVG() {
  return (
    <svg viewBox="0 0 140 120" fill="none" className="w-28 h-24 opacity-70" aria-label="Silhueta de boi">
      {/* Ox/Bull head silhouette - stylized and minimal */}
      <path
        d="M70 30
           C 60 25, 48 26, 42 34
           C 36 42, 38 52, 44 58
           C 40 62, 34 68, 36 76
           C 38 82, 46 84, 54 82
           C 58 88, 58 96, 60 100
           C 62 104, 68 104, 70 100
           C 72 96, 72 88, 76 82
           C 84 84, 92 82, 94 76
           C 96 68, 90 62, 86 58
           C 92 52, 94 42, 88 34
           C 82 26, 70 24, 70 30Z"
        fill="#E2A88D"
        opacity="0.9"
      />
      {/* Eyes */}
      <circle cx="52" cy="46" r="4" fill="#18181B" />
      <circle cx="52" cy="46" r="2" fill="#4B1D28" />
      <circle cx="88" cy="46" r="4" fill="#18181B" />
      <circle cx="88" cy="46" r="2" fill="#4B1D28" />
      {/* Nose */}
      <ellipse cx="70" cy="72" rx="12" ry="8" fill="#C47B5A" opacity="0.6" />
      <circle cx="65" cy="72" r="3" fill="#18181B" opacity="0.5" />
      <circle cx="75" cy="72" r="3" fill="#18181B" opacity="0.5" />
      {/* Horns */}
      <path d="M42 34 Q28 20 22 24 Q18 30 28 36" stroke="#E2A88D" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M98 34 Q112 20 118 24 Q122 30 112 36" stroke="#E2A88D" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#18181B] overflow-hidden">
      {/* Top border accent */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#E2A88D] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-3 items-center gap-8">
          {/* Left: Horse */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-start"
          >
            <div className="text-center">
              <HorseSVG />
              <p className="font-sans text-xs text-[#E2A88D]/40 mt-2 tracking-widest uppercase">Equinos</p>
            </div>
          </motion.div>

          {/* Center: Logo + info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            <div className="mb-6">
              <p className="font-serif text-2xl text-white mb-1">Sabrina Santos</p>
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="w-8 h-px bg-[#E2A88D]/40" />
                <span className="font-sans text-xs text-[#E2A88D] tracking-widest uppercase">Méd. Veterinária</span>
                <span className="w-8 h-px bg-[#E2A88D]/40" />
              </div>
              <p className="font-sans text-xs text-white/30 tracking-widest">CRMV 6131</p>
            </div>

            <div className="space-y-2 mb-8">
              <p className="font-sans text-xs text-white/30">
                Equinos · Bovinos · Gestão Pecuária
              </p>
              <p className="font-sans text-xs text-white/20">
                © {year} Dra. Sabrina Santos. Todos os direitos reservados.
              </p>
            </div>

            <div className="pt-4 border-t border-[#E2A88D]/10">
              <p className="font-sans text-[10px] text-white/15 tracking-widest">
                Desenvolvido com{" "}
                <span className="text-[#E2A88D]/30">♥</span>
                {" "}por equipe especializada
              </p>
            </div>
          </motion.div>

          {/* Right: Ox */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-end"
          >
            <div className="text-center">
              <OxSVG />
              <p className="font-sans text-xs text-[#E2A88D]/40 mt-2 tracking-widest uppercase">Bovinos</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom micro-line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#4B1D28] to-transparent" />
    </footer>
  );
}
