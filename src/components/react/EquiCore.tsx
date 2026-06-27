"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, FileText, Syringe, FileCheck } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Cadastro Completo",
    desc: "Proprietários, fazendas e cada animal com ficha detalhada e histórico completo.",
  },
  {
    icon: FileText,
    title: "Prontuário Digital",
    desc: "Armazenamento seguro de exames, diagnósticos e evolução clínica por animal.",
  },
  {
    icon: Syringe,
    title: "Controle de Vacinas",
    desc: "Registro cronológico de injeções, vacinas e medicações com alertas automáticos.",
  },
  {
    icon: FileCheck,
    title: "Emissão de Documentos",
    desc: "Guias e laudos para órgãos competentes emitidos com agilidade e conformidade.",
  },
];

function PhoneMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      animate={{ y: [0, -12, 0] }}
      // Note: Can't combine initial/whileInView with a separate animate for float easily,
      // so we use CSS animation via style
      style={{ animation: "float 4s ease-in-out infinite" }}
      className="relative mx-auto"
    >
      {/* Phone frame */}
      <div className="relative w-48 h-80 mx-auto">
        {/* Glow */}
        <div
          className="absolute inset-0 rounded-[32px] blur-2xl opacity-30"
          style={{ background: "linear-gradient(135deg, #E2A88D, #4B1D28)" }}
        />
        {/* Body */}
        <div className="relative w-full h-full rounded-[32px] bg-[#0f0f11] border border-[#E2A88D]/20 overflow-hidden shadow-2xl">
          {/* Notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#0f0f11] rounded-full border border-[#E2A88D]/10 z-20" />
          {/* Screen content */}
          <div className="absolute inset-0 p-3 pt-10">
            {/* App header */}
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="font-serif text-[#E2A88D] text-sm font-bold">EquiCore</span>
              <div className="w-6 h-6 rounded-full bg-[#E2A88D]/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#E2A88D]" />
              </div>
            </div>
            {/* Patient card */}
            <div className="bg-[#4B1D28]/60 rounded-xl p-2 mb-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#E2A88D]/20 flex items-center justify-center">
                  <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none">
                    <ellipse cx="10" cy="8" rx="5" ry="4" stroke="#E2A88D" strokeWidth="1" />
                    <path d="M5 8 Q4 13 6 15M15 8 Q16 13 14 15" stroke="#E2A88D" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <p className="font-sans text-white text-[9px] font-medium">Trovão · Quarto de Milha</p>
                  <p className="font-sans text-white/40 text-[8px]">7 anos · Haras Boa Vista</p>
                </div>
              </div>
            </div>
            {/* Mini chart */}
            <div className="bg-[#18181B]/80 rounded-xl p-2 mb-2">
              <p className="font-sans text-white/40 text-[8px] mb-1 uppercase tracking-wide">Peso (kg)</p>
              <svg viewBox="0 0 100 30" className="w-full h-8">
                <polyline
                  points="0,25 20,20 40,22 60,14 80,10 100,8"
                  stroke="#E2A88D"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                />
                <circle cx="100" cy="8" r="2" fill="#E2A88D" />
              </svg>
            </div>
            {/* Action buttons */}
            {["Vacina · 14/07", "Exame · 02/07", "Consulta · 20/06"].map((item, i) => (
              <motion.div
                key={i}
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="flex items-center gap-2 py-1.5 px-2 rounded-lg mb-1"
                style={{ background: "rgba(226,168,141,0.06)" }}
              >
                <div className="w-1 h-1 rounded-full bg-[#E2A88D]" />
                <span className="font-sans text-white/60 text-[8px]">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-[#E2A88D]/20" />
      </div>
    </motion.div>
  );
}

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const Icon = feature.icon;
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group relative p-6 rounded-2xl border border-[#E2A88D]/10 hover:border-[#E2A88D]/40 transition-all duration-500 cursor-default overflow-hidden"
      style={{ background: "rgba(24,24,27,0.8)" }}
    >
      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(circle at 50% 0%, rgba(226,168,141,0.08) 0%, transparent 70%)" }}
      />
      <div className="relative z-10">
        <div className="mb-4 w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(226,168,141,0.1)" }}>
          <Icon size={22} className="text-[#E2A88D]" />
        </div>
        <h4 className="font-serif text-lg text-white mb-2">{feature.title}</h4>
        <p className="font-sans text-sm text-white/50 leading-relaxed">{feature.desc}</p>
      </div>
    </motion.div>
  );
}

export default function EquiCore() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 overflow-hidden" style={{ background: "#4B1D28" }}>
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none opacity-20"
        style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(226,168,141,0.03) 40px, rgba(226,168,141,0.03) 80px)" }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E2A88D]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E2A88D]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-3 inline-flex items-center gap-2"
            >
              <span className="w-6 h-px bg-[#E2A88D]/60" />
              <span className="font-sans text-xs tracking-[0.3em] uppercase text-[#E2A88D]/80">
                Inovação no Campo
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl text-white leading-tight mb-4"
            >
              Aplicativo{" "}
              <span className="italic text-[#E2A88D]">EquiCore</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-white/60 text-base leading-relaxed mb-10 max-w-lg"
            >
              Uma plataforma de gestão clínica desenvolvida para médicos veterinários de grandes animais. Tudo que você precisa para um atendimento inteligente, ágil e documentado.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <FeatureCard key={i} feature={f} index={i} />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-10"
            >
              <a
                href="#contato"
                className="inline-flex items-center gap-3 font-sans text-sm text-[#E2A88D] hover:text-[#F0C5AE] transition-colors duration-300 group"
              >
                <span className="tracking-widest uppercase">Conhecer o EquiCore</span>
                <span className="w-8 h-px bg-[#E2A88D] group-hover:w-14 transition-all duration-300" />
              </a>
            </motion.div>
          </div>

          {/* Right: Phone mockup */}
          <div className="flex justify-center">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
