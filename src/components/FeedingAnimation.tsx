/**
 * FeedingAnimation
 * ----------------
 * Animacion que se muestra mientras se procesa la ingesta.
 * Tematica de pit-stop: luces de salida F1, mecanicos cambiando neumaticos,
 * coches zumbando por la pista de fondo, panel de telemetria con el estado.
 */
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const PHASES = [
  "DESCARGANDO AUDIO...",
  "TRANSCRIBIENDO CON WHISPER...",
  "ANALIZANDO RELEVANCIA...",
  "GENERANDO RESUMEN...",
  "CALENTANDO NEUMATICOS...",
  "REVISANDO TELEMETRIA...",
];

export default function FeedingAnimation() {
  const [phaseIdx, setPhaseIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPhaseIdx((i) => (i + 1) % PHASES.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-full bg-gradient-to-b from-pit-panel to-pit-bg border border-pit-border rounded-xl overflow-hidden">
      {/* Luces de salida F1 */}
      <div className="flex justify-center gap-3 py-6 border-b border-pit-border">
        {Array.from({ length: 5 }).map((_, i) => (
          <StartingLight key={i} delay={i * 0.3} />
        ))}
      </div>

      {/* Pista con coches zumbando de fondo */}
      <div className="relative h-32 overflow-hidden border-b border-pit-border">
        {/* Lineas de pista */}
        <div className="absolute inset-0 flex flex-col justify-center gap-8 pointer-events-none">
          <TrackLine />
          <TrackLine offset={0.5} />
        </div>
        {/* Coches a distintas velocidades */}
        <ZoomingCar color="#e10600" duration={2.4} delay={0} y={20} />
        <ZoomingCar color="#f5f5f7" duration={3.2} delay={0.8} y={56} />
        <ZoomingCar color="#9b9ba8" duration={4.0} delay={1.6} y={88} />
      </div>

      {/* Pit boxes con mecanicos cambiando neumaticos */}
      <div className="grid grid-cols-3 gap-4 p-6 border-b border-pit-border">
        <PitBox label="BOX 1" delay={0} />
        <PitBox label="BOX 2" delay={0.4} />
        <PitBox label="BOX 3" delay={0.8} />
      </div>

      {/* Panel de telemetria con la fase actual */}
      <div className="px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            className="h-2.5 w-2.5 rounded-full bg-pit-red"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <span className="text-xs text-pit-text-dim uppercase tracking-[0.3em]">
            Telemetria
          </span>
        </div>
        <div className="relative h-6 min-w-[260px] text-right overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={phaseIdx}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 text-sm font-mono text-pit-red"
            >
              {PHASES[phaseIdx]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ---------- subcomponentes ----------

function StartingLight({ delay }: { delay: number }) {
  // Cada luz se enciende roja, todas se mantienen, todas se apagan = "GO!"
  // Loop continuo.
  return (
    <motion.div
      className="h-6 w-6 rounded-full border-2 border-pit-border"
      animate={{
        backgroundColor: [
          "rgba(225,6,0,0)",
          "rgba(225,6,0,1)",
          "rgba(225,6,0,1)",
          "rgba(225,6,0,0)",
        ],
        boxShadow: [
          "0 0 0px rgba(225,6,0,0)",
          "0 0 16px rgba(225,6,0,0.9)",
          "0 0 16px rgba(225,6,0,0.9)",
          "0 0 0px rgba(225,6,0,0)",
        ],
      }}
      transition={{
        duration: 3,
        times: [0, 0.4, 0.7, 0.9],
        repeat: Infinity,
        delay,
      }}
    />
  );
}

function TrackLine({ offset = 0 }: { offset?: number }) {
  return (
    <div className="relative h-0.5 w-full">
      <motion.div
        className="absolute inset-0 flex"
        animate={{ x: ["0%", "-100%"] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "linear", delay: offset }}
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            className="h-0.5 w-12 mr-4 bg-pit-border shrink-0"
          />
        ))}
      </motion.div>
    </div>
  );
}

function ZoomingCar({
  color,
  duration,
  delay,
  y,
}: {
  color: string;
  duration: number;
  delay: number;
  y: number;
}) {
  return (
    <motion.div
      className="absolute"
      style={{ top: y }}
      initial={{ x: "-20%" }}
      animate={{ x: ["-20%", "120%"] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
    >
      <CarSilhouette color={color} />
    </motion.div>
  );
}

function CarSilhouette({ color }: { color: string }) {
  // Silueta lateral de un coche de carreras estilizado.
  return (
    <svg width="80" height="22" viewBox="0 0 80 22" fill="none">
      {/* Estela de velocidad */}
      <line x1="0" y1="11" x2="14" y2="11" stroke={color} strokeOpacity="0.25" strokeWidth="1" />
      <line x1="0" y1="7" x2="10" y2="7" stroke={color} strokeOpacity="0.15" strokeWidth="1" />
      <line x1="0" y1="15" x2="10" y2="15" stroke={color} strokeOpacity="0.15" strokeWidth="1" />
      {/* Cuerpo */}
      <path
        d="M16 14 L20 8 L48 6 L64 8 L74 10 L74 14 Z"
        fill={color}
      />
      {/* Cabina */}
      <path d="M34 6 L42 2 L52 4 L48 6 Z" fill={color} fillOpacity="0.6" />
      {/* Ruedas */}
      <circle cx="26" cy="16" r="4" fill="#0a0a0c" stroke={color} strokeWidth="1.5" />
      <circle cx="64" cy="16" r="4" fill="#0a0a0c" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

function PitBox({ label, delay }: { label: string; delay: number }) {
  return (
    <div className="bg-pit-bg border border-pit-border rounded-lg p-4 flex flex-col items-center gap-3">
      <div className="text-[10px] text-pit-text-dim tracking-[0.2em]">{label}</div>
      <div className="flex items-center gap-2">
        {/* Mecanico izquierdo */}
        <motion.div
          animate={{ rotate: [0, -15, 0, 15, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay }}
          className="text-pit-text-dim"
        >
          <WrenchIcon />
        </motion.div>
        {/* Coche estatico en pit */}
        <CarSilhouette color="#e10600" />
        {/* Neumatico siendo cambiado */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 0.7, repeat: Infinity, ease: "linear", delay: delay + 0.1 }}
        >
          <TireIcon />
        </motion.div>
      </div>
    </div>
  );
}

function WrenchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-2 2.5-2.5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TireIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#9b9ba8" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" fill="#0a0a0c" stroke="#9b9ba8" strokeWidth="1.5" />
      <line x1="12" y1="2" x2="12" y2="8" stroke="#9b9ba8" strokeWidth="1.2" />
      <line x1="12" y1="16" x2="12" y2="22" stroke="#9b9ba8" strokeWidth="1.2" />
      <line x1="2" y1="12" x2="8" y2="12" stroke="#9b9ba8" strokeWidth="1.2" />
      <line x1="16" y1="12" x2="22" y2="12" stroke="#9b9ba8" strokeWidth="1.2" />
    </svg>
  );
}
