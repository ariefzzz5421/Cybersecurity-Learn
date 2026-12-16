"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { Step } from "@/data/chapters";

const mono = "font-mono tabular-nums";
const NODES = [
  { x: 92, label: "INPUT", fill: "#7DD3FC" },
  { x: 300, label: "PROSES", fill: "#FDE68A" },
  { x: 508, label: "OUTPUT", fill: "#DDD6FE" },
] as const;

/**
 * ExplorableStageViewport — dua lapisan yang selalu sinkron pada langkah aktif:
 * lapisan 1 telemetri INPUT / PROSES / OUTPUT, lapisan 2 kanvas vektor
 * Input → Process → Output dengan panah markerEnd, grid radial-mask,
 * packet yang terserap (double-blink) di node proses, dan token kontinu
 * ber-stagger selama playing. Stepper 1..5 di kiri bawah,
 * Reset / Play-Pause di kanan bawah.
 */
export default function ExplorableStageViewport({
  steps,
  accent,
  ariaLabel,
  children,
}: {
  steps: Step[];
  accent: string;
  ariaLabel: string;
  children?: React.ReactNode;
}) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setStep((s) => (s + 1) % steps.length), 2600);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const s = steps[step];
  const values = [s.input, s.process, s.output];

  return (
    <section
      aria-label={ariaLabel}
      className="rounded-3xl border border-[#18181B] bg-[#FAF9F5] p-3 shadow-[4px_4px_0_#18181B] sm:p-4"
    >
      {/* Lapisan 1 — telemetri sinkron dengan langkah aktif */}
      <div className="mb-3 grid grid-cols-3 gap-2" aria-live="polite">
        {NODES.map((n, i) => (
          <div key={n.label} className="min-w-0 rounded-xl border border-[#D6D3CD] px-2.5 py-2" style={{ background: n.fill }}>
            <p className={`truncate text-[9px] tracking-[0.14em] ${mono}`}>{n.label}</p>
            <AnimatePresence mode="wait">
              <motion.p
                key={values[i]}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className={`truncate text-[12px] font-bold ${mono}`}
                title={values[i]}
              >
                {values[i]}
              </motion.p>
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Lapisan 2 — kanvas vektor */}
      <div className="relative overflow-hidden rounded-2xl border border-[#D6D3CD] bg-[#FAF9F5]">
        <div className="paper-grid absolute inset-0" aria-hidden />
        <svg viewBox="0 0 600 210" className="relative block w-full" role="img" aria-label={`Aliran ${s.input} menuju ${s.output}`}>
          <defs>
            <marker id="stage-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="#3F3F46" />
            </marker>
          </defs>

          {/* Panah vektor Input → Process → Output */}
          <line x1="146" y1="96" x2="240" y2="96" stroke="#3F3F46" strokeWidth="1.8" markerEnd="url(#stage-arrow)" />
          <line x1="354" y1="96" x2="448" y2="96" stroke="#3F3F46" strokeWidth="1.8" markerEnd="url(#stage-arrow)" />

          {/* Token kontinu ber-stagger selama playing (putaran SHA / aliran jaringan) */}
          {playing &&
            [0, 1, 2, 3].map((i) => (
              <motion.circle
                key={`token-${i}`}
                r="3.2"
                cy="96"
                fill={i % 2 ? "#18181B" : accent}
                stroke="#18181B"
                strokeWidth="0.8"
                initial={{ cx: 92, opacity: 0 }}
                animate={{ cx: [92, 508], opacity: [0, 0.85, 0.85, 0] }}
                transition={{ duration: 2.6, delay: i * 0.65, repeat: Infinity, ease: "linear", times: [0, 0.12, 0.88, 1] }}
              />
            ))}

          {/* Packet utama: meluncur, terserap node proses dengan double-blink
              opacity [1,.2,1,0] + scale [1,1.25,.3], tanpa dwell, lalu ke output */}
          <motion.g
            key={`packet-${step}`}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ x: 0, opacity: 1, scale: 1 }}
            animate={{ x: [0, 208, 208, 416], opacity: [1, 0.2, 1, 0], scale: [1, 1.25, 0.3] }}
            transition={{
              duration: 2.2,
              ease: "easeInOut",
              x: { times: [0, 0.46, 0.56, 1] },
              opacity: { times: [0, 0.46, 0.56, 1] },
              scale: { times: [0, 0.5, 1] },
            }}
          >
            <circle cx="92" cy="96" r="7" fill={accent} stroke="#18181B" strokeWidth="1.6" />
            <circle cx="92" cy="96" r="2.4" fill="#18181B" />
          </motion.g>

          {NODES.map((n, i) => (
            <g key={n.label}>
              <polygon
                points={`${n.x - 52},118 ${n.x},134 ${n.x + 52},118 ${n.x + 52},128 ${n.x},144 ${n.x - 52},128`}
                fill="#E4DFD3"
                stroke="#D2CCC0"
              />
              <motion.rect
                x={n.x - 52}
                y="66"
                width="104"
                height="52"
                rx="12"
                fill={n.fill}
                stroke="#18181B"
                strokeWidth={i === 1 ? 2 : 1.2}
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 0.5, delay: i * 0.46 }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
              <text x={n.x} y="86" textAnchor="middle" fontSize="9" fontFamily="var(--font-jetbrains),monospace" letterSpacing="1.5">
                {n.label}
              </text>
              <text x={n.x} y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-jetbrains),monospace">
                {values[i].length > 15 ? values[i].slice(0, 14) + "…" : values[i]}
              </text>
            </g>
          ))}
          <text x="300" y="182" textAnchor="middle" fontSize="10" fill="#52525B" fontFamily="var(--font-jetbrains),monospace">
            langkah {step + 1} dari {steps.length} · {s.title}
          </text>
        </svg>
      </div>

      {/* Narasi langkah aktif */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="px-1 pt-3"
        >
          <h3 className="font-[family-name:var(--font-grotesk)] text-[16px] font-bold tracking-tight">{s.title}</h3>
          <p className="mt-1 text-[13.5px] leading-relaxed text-zinc-700">{s.body}</p>
        </motion.div>
      </AnimatePresence>

      {/* Stepper 1..5 kiri · Reset / Play-Pause kanan bawah */}
      <div className="mt-3 flex items-center gap-2 px-1">
        <div className="flex gap-1.5" role="tablist" aria-label="Langkah">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setStep(i);
                setPlaying(false);
              }}
              aria-label={`Langkah ${i + 1}`}
              aria-selected={i === step}
              role="tab"
              className={`h-8 w-8 rounded-lg border text-[12px] font-bold ${mono} ${
                i === step ? "border-[#18181B] bg-[#18181B] text-white" : "border-[#D6D3CD] bg-white"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-1.5">
          <button
            onClick={() => {
              setStep(0);
              setPlaying(false);
            }}
            className="grid h-9 w-9 place-items-center rounded-lg border border-[#D6D3CD] bg-white"
            aria-label="Reset"
          >
            <RotateCcw size={16} />
          </button>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex h-9 items-center gap-1.5 rounded-lg border border-[#18181B] bg-[#CBE5B5] px-3 text-[12px] font-bold"
            aria-label={playing ? "Jeda" : "Putar"}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />} {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>

      {children}
    </section>
  );
}
