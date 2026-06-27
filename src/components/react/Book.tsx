"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ShoppingBag, Star } from "lucide-react";

function Book3D() {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 150, damping: 25 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    const y = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    rotateX.set(-x * 15);
    rotateY.set(y * 15);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-[800px] cursor-pointer select-none"
      style={{ perspective: "800px" }}
    >
      <motion.div
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: "preserve-3d",
        }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-64 h-80"
      >
        {/* Book cover (front) */}
        <div
          className="absolute inset-0 rounded-r-md rounded-l-sm overflow-hidden shadow-2xl"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Cover gradient */}
          <div
            className="w-full h-full flex flex-col justify-between p-6"
            style={{
              background: "linear-gradient(160deg, #4B1D28 0%, #2d0f18 60%, #18181B 100%)",
            }}
          >
            {/* Top accent line */}
            <div className="w-full h-0.5 bg-gradient-to-r from-[#E2A88D] to-transparent" />

            {/* Cover art */}
            <div className="flex-1 flex items-center justify-center py-4">
              <svg viewBox="0 0 120 100" className="w-32 h-28" fill="none">
                {/* Cow/bovine head silhouette */}
                <ellipse cx="60" cy="55" rx="30" ry="28" stroke="#E2A88D" strokeWidth="1" opacity="0.6" />
                <path d="M40 40 Q30 20 28 15 M80 40 Q90 20 92 15" stroke="#E2A88D" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
                <circle cx="50" cy="52" r="4" fill="#E2A88D" opacity="0.5" />
                <circle cx="70" cy="52" r="4" fill="#E2A88D" opacity="0.5" />
                <ellipse cx="60" cy="68" rx="10" ry="6" stroke="#E2A88D" strokeWidth="1" opacity="0.5" />
                {/* Field lines */}
                <path d="M10 90 Q60 75 110 90" stroke="#E2A88D" strokeWidth="0.5" opacity="0.3" />
                <path d="M15 95 Q60 82 105 95" stroke="#E2A88D" strokeWidth="0.5" opacity="0.2" />
              </svg>
            </div>

            {/* Title area */}
            <div>
              <div className="w-12 h-px bg-[#E2A88D]/40 mb-3" />
              <p className="font-serif italic text-[#E2A88D] text-lg leading-tight mb-1">Cria e Recria</p>
              <p className="font-sans text-white/50 text-xs tracking-widest uppercase leading-tight mb-3">
                Método para Máxima Lucratividade
              </p>
              <p className="font-sans text-white/30 text-xs">Dra. Sabrina Santos</p>
              <div className="w-full h-0.5 bg-gradient-to-r from-[#E2A88D] to-transparent mt-4" />
            </div>
          </div>

          {/* Shine overlay */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(105deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0) 70%)",
              rotateY: useTransform(springY, [-15, 15], [-30, 30]),
            }}
          />
        </div>

        {/* Book spine */}
        <div
          className="absolute top-0 left-0 w-4 h-full rounded-l-sm"
          style={{
            background: "linear-gradient(to right, #2d0f18, #4B1D28)",
            transform: "rotateY(-90deg) translateX(-2px)",
            transformOrigin: "left center",
            boxShadow: "-4px 0 12px rgba(0,0,0,0.5)",
          }}
        />

        {/* Shadow */}
        <div
          className="absolute -bottom-4 left-2 right-2 h-8 rounded-full blur-xl opacity-50"
          style={{
            background: "#4B1D28",
            transform: "translateZ(-30px)",
          }}
        />
      </motion.div>
    </div>
  );
}

export default function Book() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 bg-[#18181B] overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 0% 50%, rgba(75,29,40,0.3) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: 3D Book */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <Book3D />
          </motion.div>

          {/* Right: Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-3 inline-flex items-center gap-2"
            >
              <span className="w-6 h-px bg-[#E2A88D]/60" />
              <span className="font-sans text-xs tracking-[0.3em] uppercase text-[#E2A88D]/80">
                Literatura Técnica
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6"
            >
              Expert em{" "}
              <span className="italic text-gradient">Cria e Recria</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-white/60 text-base leading-relaxed mb-6"
            >
              Um guia técnico e prático que reúne anos de experiência em campo e pesquisa científica. O livro apresenta um método estruturado para maximizar os resultados financeiros nas fases de cria e recria bovina, com protocolos replicáveis para qualquer escala de produção.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-sans text-white/50 text-sm leading-relaxed mb-8"
            >
              Da genética à nutrição estratégica, da saúde preventiva ao desmame otimizado — cada capítulo é um passo mensurável em direção à pecuária de precisão.
            </motion.p>

            {/* Star rating */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex items-center gap-2 mb-8"
            >
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-[#E2A88D] text-[#E2A88D]" />
              ))}
              <span className="font-sans text-sm text-white/40 ml-2">Referência Nacional</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <a
                href="#contato"
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full overflow-hidden"
                style={{ background: "linear-gradient(135deg, #E2A88D, #C47B5A)" }}
              >
                <motion.span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(135deg, #C47B5A, #E2A88D)" }}
                />
                <ShoppingBag size={16} className="relative z-10 text-[#18181B]" />
                <span className="relative z-10 font-sans font-medium text-[#18181B] text-sm tracking-widest uppercase">
                  Garantir Meu Exemplar
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
