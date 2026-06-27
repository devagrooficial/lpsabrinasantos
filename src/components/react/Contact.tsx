"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Phone } from "lucide-react";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58a2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FloatingInput({
  label,
  type = "text",
  name,
}: {
  label: string;
  type?: string;
  name: string;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const active = focused || value.length > 0;

  return (
    <div className="relative">
      <label
        className="absolute left-0 transition-all duration-300 pointer-events-none font-sans"
        style={{
          top: active ? "-18px" : "12px",
          fontSize: active ? "10px" : "14px",
          color: active ? "#E2A88D" : "rgba(255,255,255,0.4)",
          letterSpacing: active ? "0.15em" : "0",
          textTransform: active ? "uppercase" : "none",
        }}
      >
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          name={name}
          rows={4}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent border-b border-white/10 pt-3 pb-2 text-white font-sans text-sm resize-none outline-none transition-colors duration-300 focus:border-[#E2A88D]/60"
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent border-b border-white/10 pt-3 pb-2 text-white font-sans text-sm outline-none transition-colors duration-300 focus:border-[#E2A88D]/60"
        />
      )}
      <motion.div
        className="absolute bottom-0 left-0 h-px bg-[#E2A88D]"
        animate={{ width: focused ? "100%" : "0%" }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
}

const socials = [
  {
    icon: Phone,
    label: "WhatsApp",
    href: "https://wa.me/5500000000000",
    color: "#25D366",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    href: "https://instagram.com/sabrinasantosmvet",
    color: "#E2A88D",
  },
  {
    icon: YoutubeIcon,
    label: "YouTube",
    href: "https://youtube.com/@sabrinasantosmvet",
    color: "#FF0000",
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contato" ref={ref} className="relative py-28 overflow-hidden" style={{ background: "#4B1D28" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(226,168,141,0.08) 0%, transparent 70%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E2A88D]/30 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-[#E2A88D]/80 mb-4 block">
            Vamos Conversar
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight">
            Pronto para{" "}
            <span className="italic text-gradient">transformar</span>
            <br />seu rebanho?
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center"
              >
                <div className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center"
                  style={{ background: "rgba(226,168,141,0.15)" }}>
                  <Send size={24} className="text-[#E2A88D]" />
                </div>
                <p className="font-serif text-2xl text-white mb-2">Mensagem enviada!</p>
                <p className="font-sans text-sm text-white/50">Retornaremos em breve.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <FloatingInput label="Seu nome" name="name" />
                <FloatingInput label="E-mail" type="email" name="email" />
                <FloatingInput label="WhatsApp" type="tel" name="phone" />
                <FloatingInput label="Mensagem" type="textarea" name="message" />

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative w-full flex items-center justify-center gap-3 py-4 rounded-full overflow-hidden font-sans font-medium text-[#18181B] text-sm tracking-widest uppercase"
                >
                  <span className="absolute inset-0 bg-[#E2A88D] transition-all duration-500" />
                  <motion.span
                    className="absolute inset-0 bg-[#C47B5A]"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.4 }}
                  />
                  <Send size={14} className="relative z-10" />
                  <span className="relative z-10">Enviar Mensagem</span>
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Right: Social + info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            <div>
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-white/40 mb-6">
                Acesso Rápido
              </p>
              <div className="space-y-4">
                {socials.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.a
                      key={i}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      whileHover={{ x: 8 }}
                      className="group flex items-center gap-4 py-4 border-b border-white/5 hover:border-[#E2A88D]/20 transition-colors duration-300"
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                        style={{ background: "rgba(226,168,141,0.1)" }}
                      >
                        <Icon size={18} style={{ color: s.color }} />
                      </div>
                      <div>
                        <p className="font-sans text-sm text-white group-hover:text-[#E2A88D] transition-colors duration-300">
                          {s.label}
                        </p>
                        <p className="font-sans text-xs text-white/30">Conecte-se agora</p>
                      </div>
                      <span className="ml-auto text-white/20 group-hover:text-[#E2A88D] transition-colors duration-300 text-lg">
                        →
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="p-6 rounded-2xl glass">
              <p className="font-serif text-[#E2A88D] text-lg mb-2">
                "O campo recompensa quem une ciência e cuidado."
              </p>
              <p className="font-sans text-xs text-white/40">— Dra. Sabrina Santos</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
