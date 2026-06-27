"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Award, MapPin, BookOpen } from "lucide-react";

function useCounter(target: number, inView: boolean, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      current = Math.min(current + increment, target);
      setCount(Math.floor(current));
      if (frame >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return count;
}

const stats = [
  { value: 1200, suffix: "+", label: "Animais Atendidos" },
  { value: 15, suffix: "+", label: "Anos de Experiência" },
  { value: 8, suffix: "", label: "Estados Atuados" },
  { value: 3, suffix: "", label: "Publicações Científicas" },
];

function StatCard({ stat, inView }: { stat: typeof stats[0]; inView: boolean }) {
  const count = useCounter(stat.value, inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      className="text-center"
    >
      <p className="font-serif text-4xl md:text-5xl text-gradient font-bold">
        {count}{stat.suffix}
      </p>
      <p className="font-sans text-xs text-white/40 tracking-widest uppercase mt-2">{stat.label}</p>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const credentials = [
    { icon: Award, text: "CRMV 6131 — Medicina Veterinária" },
    { icon: MapPin, text: "Especialista em Grandes Animais" },
    { icon: BookOpen, text: "Pesquisadora em Nutrição Animal" },
  ];

  return (
    <section id="sobre" ref={ref} className="relative py-28 bg-[#18181B] overflow-hidden">
      {/* Diagonal accent */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none opacity-10"
        style={{
          background: "linear-gradient(135deg, transparent 0%, #4B1D28 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 pb-24 border-b border-[#E2A88D]/10">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
            >
              <StatCard stat={s} inView={inView} />
            </motion.div>
          ))}
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left: Photo placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative w-full aspect-[3/4] max-w-sm mx-auto">
              {/* Decorative frame */}
              <div
                className="absolute -top-4 -left-4 w-full h-full rounded-2xl border border-[#E2A88D]/20"
                style={{ background: "rgba(75,29,40,0.2)" }}
              />
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#4B1D28]/30">
                {/* Placeholder: replace with <img src="/sabrina-campo.jpg" alt="Sabrina em campo" className="w-full h-full object-cover" /> */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <svg viewBox="0 0 100 120" className="w-24 h-28 opacity-20" fill="none">
                    <circle cx="50" cy="35" r="20" stroke="#E2A88D" strokeWidth="1.5" />
                    <path d="M20 120 Q50 80 80 120" stroke="#E2A88D" strokeWidth="1.5" fill="none" />
                    {/* Field context */}
                    <path d="M5 100 Q50 85 95 100" stroke="#E2A88D" strokeWidth="0.5" />
                    <path d="M0 110 Q50 95 100 110" stroke="#E2A88D" strokeWidth="0.5" />
                  </svg>
                  <p className="font-sans text-xs text-white/20 tracking-widest uppercase">Foto em Campo</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/80 via-transparent to-transparent" />
              </div>
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -right-6 glass rounded-2xl p-4 glow-accent"
              >
                <p className="font-serif text-[#E2A88D] text-2xl font-bold">CRMV</p>
                <p className="font-sans text-white/60 text-xs">6131</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Bio */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-3 inline-flex items-center gap-2"
            >
              <span className="w-6 h-px bg-[#E2A88D]/60" />
              <span className="font-sans text-xs tracking-[0.3em] uppercase text-[#E2A88D]/80">
                A Especialista
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6"
            >
              Dra. Sabrina{" "}
              <span className="italic text-gradient">Santos</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-4 mb-8"
            >
              <p className="font-sans text-white/60 text-base leading-relaxed">
                Com mais de uma década dedicada à medicina veterinária de grandes animais, a Dra. Sabrina Santos construiu uma trajetória marcada pela fusão entre ciência rigorosa e aplicação prática no campo.
              </p>
              <p className="font-sans text-white/50 text-base leading-relaxed">
                Registrada sob o CRMV 6131, desenvolve trabalho especializado em equinos e bovinos, com foco em nutrição estratégica, manejo reprodutivo e saúde preventiva — pilares que ela traduz em protocolos diretos para propriedades de qualquer porte.
              </p>
              <p className="font-sans text-white/50 text-base leading-relaxed">
                Sua abordagem une a precisão da medicina veterinária moderna com o entendimento profundo das realidades produtivas do campo brasileiro, tornando-a uma referência em gestão pecuária integrada.
              </p>
            </motion.div>

            {/* Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="space-y-3"
            >
              {credentials.map((c, i) => {
                const Icon = c.icon;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(226,168,141,0.1)" }}>
                      <Icon size={14} className="text-[#E2A88D]" />
                    </div>
                    <span className="font-sans text-sm text-white/60">{c.text}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
