"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, MessageCircle } from "lucide-react";

const PARTICLE_COUNT = 18;

function Particles() {
  const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 8,
    duration: Math.random() * 10 + 12,
    opacity: Math.random() * 0.5 + 0.2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            bottom: "-20px",
            width: p.size,
            height: p.size,
            backgroundColor: "#E2A88D",
            opacity: 0,
          }}
          animate={{
            y: [0, -900],
            x: [0, (Math.random() - 0.5) * 100],
            opacity: [0, p.opacity, p.opacity, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
      {/* Decorative organic lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d="M 0 300 Q 200 100 400 300 T 800 300"
          stroke="#E2A88D"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
        />
        <motion.path
          d="M 0 400 Q 300 200 600 400 T 900 300"
          stroke="#E2A88D"
          strokeWidth="0.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 4, delay: 1, ease: "easeInOut" }}
        />
        <motion.ellipse
          cx="680"
          cy="120"
          rx="180"
          ry="180"
          stroke="#E2A88D"
          strokeWidth="0.5"
          fill="none"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 2, delay: 0.8 }}
        />
        <motion.ellipse
          cx="680"
          cy="120"
          rx="120"
          ry="120"
          stroke="#E2A88D"
          strokeWidth="0.5"
          fill="none"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.2 }}
          transition={{ duration: 2, delay: 1.2 }}
        />
      </svg>
    </div>
  );
}

const titleVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const wordVariants = {
  hidden: { y: 60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function SplitTitle() {
  const line1 = ["Pecuária", "+", "Gestão", "+", "Nutrição"];
  const line2 = ["=", "Lucratividade"];

  return (
    <motion.h1
      variants={titleVariants}
      initial="hidden"
      animate="visible"
      className="leading-none"
    >
      <div className="flex flex-wrap gap-x-4 gap-y-2 mb-2">
        {line1.map((word, i) => (
          <motion.span
            key={i}
            variants={wordVariants}
            className={
              word === "+"
                ? "text-[#E2A88D] font-sans font-light text-4xl md:text-5xl lg:text-6xl self-end mb-2"
                : "font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white"
            }
          >
            {word}
          </motion.span>
        ))}
      </div>
      <div className="flex items-center gap-4">
        {line2.map((word, i) => (
          <motion.span
            key={i}
            variants={wordVariants}
            className={
              word === "="
                ? "text-[#E2A88D] font-sans font-light text-4xl md:text-5xl lg:text-6xl"
                : "font-serif italic text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-gradient"
            }
          >
            {word}
          </motion.span>
        ))}
      </div>
    </motion.h1>
  );
}

function MagneticButton({ children, href }: { children: React.ReactNode; href?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.3);
    y.set((e.clientY - centerY) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href || "#contato"}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      className="group relative inline-flex items-center gap-3 px-8 py-4 overflow-hidden rounded-full cursor-pointer"
    >
      <span className="absolute inset-0 bg-[#E2A88D] transition-all duration-500 group-hover:scale-105" />
      <motion.span
        className="absolute inset-0 bg-[#C47B5A]"
        initial={{ x: "-100%" }}
        whileHover={{ x: "0%" }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      />
      <span className="relative z-10 font-sans font-medium text-[#18181B] text-sm tracking-widest uppercase">
        {children}
      </span>
      <MessageCircle size={16} className="relative z-10 text-[#18181B]" />
    </motion.a>
  );
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-screen bg-[#18181B] flex items-center overflow-hidden">
      <Particles />

      {/* Radial glow top right */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle at center, rgba(75,29,40,0.6) 0%, transparent 70%)" }} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Typography */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2"
            >
              <span className="w-8 h-px bg-[#E2A88D]" />
              <span className="font-sans text-xs tracking-[0.3em] uppercase text-[#E2A88D]">
                Médica Veterinária · CRMV 6131
              </span>
            </motion.div>

            <div className="mb-8 overflow-hidden">
              <SplitTitle />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1 }}
              className="font-sans text-white/60 text-lg leading-relaxed mb-10 max-w-md"
            >
              Transformando a saúde animal em resultado financeiro. Especialista em equinos e bovinos com método comprovado em campo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className="flex flex-wrap items-center gap-5"
            >
              <MagneticButton href="#contato">Fale com a Especialista</MagneticButton>
              <a
                href="#sobre"
                className="font-sans text-sm text-white/50 hover:text-[#E2A88D] transition-colors duration-300 tracking-widest uppercase"
              >
                Saiba mais
              </a>
            </motion.div>
          </div>

          {/* Right: Photo placeholder with animated frame */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Animated border */}
              <motion.div
                className="absolute -inset-3 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, #E2A88D 0%, transparent 50%, #4B1D28 100%)",
                }}
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <div className="relative w-72 h-96 lg:w-80 lg:h-[480px] rounded-2xl overflow-hidden bg-[#4B1D28]/40">
                {/* Placeholder: replace with <img src="/sabrina.jpg" alt="Sabrina Santos" className="w-full h-full object-cover" /> */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <svg viewBox="0 0 80 80" className="w-20 h-20 opacity-30" fill="none">
                    <circle cx="40" cy="28" r="16" stroke="#E2A88D" strokeWidth="1.5" />
                    <path d="M10 80 Q40 50 70 80" stroke="#E2A88D" strokeWidth="1.5" fill="none" />
                  </svg>
                  <p className="font-sans text-xs text-white/30 tracking-widest uppercase">Foto Profissional</p>
                </div>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-serif text-xl text-white">Dra. Sabrina Santos</p>
                  <p className="font-sans text-xs text-[#E2A88D] tracking-widest uppercase mt-1">Equinos & Bovinos</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-sans text-xs text-white/30 tracking-widest uppercase">Explorar</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} className="text-[#E2A88D]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
