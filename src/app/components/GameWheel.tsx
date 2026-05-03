import { useEffect, useRef, useState } from "react";

const SECTORS = [
  { value: "50", fill: "#7c2d12", stroke: "#f59e0b", textColor: "#fef3c7" },
  { value: "x2", fill: "#831843", stroke: "#ec4899", textColor: "#fce7f3" },
  { value: "10", fill: "#2e1065", stroke: "#a855f7", textColor: "#f5f3ff" },
  { value: "+1", match: "+1 буква", fill: "#0c4a6e", stroke: "#0ea5e9", textColor: "#e0f2fe", subValue: "буква" },
  { value: "40", fill: "#78350f", stroke: "#f59e0b", textColor: "#fef3c7" },
  { value: "Пусто", fill: "#0f172a", stroke: "#475569", textColor: "#94a3b8" },
  { value: "20", fill: "#3b0764", stroke: "#c084fc", textColor: "#faf5ff" },
  { value: "30", fill: "#134e4a", stroke: "#14b8a6", textColor: "#ccfbf1" },
];

const CX = 200;
const CY = 200;
const OUTER_R = 170;
const INNER_R = 44;
const TEXT_R = 116;
const N = SECTORS.length;
const SECTOR_ANGLE = 360 / N;

const toRad = (deg: number) => (deg * Math.PI) / 180;

function getSectorPath(i: number): string {
  const startDeg = i * SECTOR_ANGLE - 90;
  const endDeg = startDeg + SECTOR_ANGLE;
  const s = toRad(startDeg);
  const e = toRad(endDeg);
  const x1 = CX + OUTER_R * Math.cos(s);
  const y1 = CY + OUTER_R * Math.sin(s);
  const x2 = CX + OUTER_R * Math.cos(e);
  const y2 = CY + OUTER_R * Math.sin(e);
  const xi1 = CX + INNER_R * Math.cos(s);
  const yi1 = CY + INNER_R * Math.sin(s);
  const xi2 = CX + INNER_R * Math.cos(e);
  const yi2 = CY + INNER_R * Math.sin(e);
  return `M ${xi1} ${yi1} L ${x1} ${y1} A ${OUTER_R} ${OUTER_R} 0 0 1 ${x2} ${y2} L ${xi2} ${yi2} A ${INNER_R} ${INNER_R} 0 0 0 ${xi1} ${yi1} Z`;
}

function getTextPos(i: number) {
  const midDeg = i * SECTOR_ANGLE - 90 + SECTOR_ANGLE / 2;
  return {
    x: CX + TEXT_R * Math.cos(toRad(midDeg)),
    y: CY + TEXT_R * Math.sin(toRad(midDeg)),
    rotate: midDeg + 90,
  };
}

function getDividerLine(i: number) {
  const angleDeg = i * SECTOR_ANGLE - 90;
  const rad = toRad(angleDeg);
  return {
    x1: CX + INNER_R * Math.cos(rad),
    y1: CY + INNER_R * Math.sin(rad),
    x2: CX + OUTER_R * Math.cos(rad),
    y2: CY + OUTER_R * Math.sin(rad),
  };
}

interface GameWheelProps {
  spinning?: boolean;
  result?: string;
}

export function GameWheel({ spinning, result }: GameWheelProps) {
  const [rotation, setRotation] = useState(0);
  const spinInitiatedRef = useRef(false);

  useEffect(() => {
    if (spinning && !spinInitiatedRef.current) {
      spinInitiatedRef.current = true;
      const targetSector = Math.max(
        0,
        SECTORS.findIndex((sector) => sector.value === result || sector.match === result),
      );
      const targetCenter = -90 + targetSector * SECTOR_ANGLE + SECTOR_ANGLE / 2;
      const targetMod = ((-90 - targetCenter) % 360 + 360) % 360;

      setRotation((prev) => {
        const currentMod = ((prev % 360) + 360) % 360;
        const delta = (targetMod - currentMod + 360) % 360;
        return prev + 7 * 360 + delta;
      });
    }
    if (!spinning) {
      spinInitiatedRef.current = false;
    }
  }, [spinning, result]);

  return (
    <div className="relative flex flex-col items-center mx-auto h-[360px] w-full max-w-[340px] sm:h-[440px] sm:max-w-[420px] lg:h-[540px] lg:max-w-[500px]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-8 sm:h-12 bg-gradient-to-b from-amber-300/90 to-transparent blur-[2px]" />
      <div className="absolute top-0 left-[38%] w-px h-8 sm:h-10 bg-gradient-to-b from-cyan-300/70 to-transparent blur-[2px]" />
      <div className="absolute top-0 right-[38%] w-px h-8 sm:h-10 bg-gradient-to-b from-pink-300/70 to-transparent blur-[2px]" />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="h-64 w-64 rounded-full bg-gradient-to-br from-purple-600/25 via-pink-500/15 to-cyan-500/20 blur-[45px] animate-pulse sm:h-80 sm:w-80 lg:h-96 lg:w-96 lg:blur-[60px]" />
      </div>

      <div className="relative z-30 mb-[-6px]">
        <svg className="h-7 w-10 sm:h-9 sm:w-12" viewBox="0 0 48 36">
          <defs>
            <linearGradient id="ptrGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fcd34d" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <filter id="ptrGlow">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <polygon points="24,34 6,4 42,4" fill="rgba(0,0,0,0.4)" transform="translate(2,2)" />
          <polygon points="24,34 6,4 42,4" fill="url(#ptrGrad)" stroke="#fbbf24" strokeWidth="1.5" filter="url(#ptrGlow)" />
          <polygon points="24,34 6,4 15,4" fill="rgba(255,255,255,0.2)" />
        </svg>
      </div>

      <svg viewBox="0 0 400 400" width="100%" height="100%" className="max-h-[330px] max-w-[330px] sm:max-h-[410px] sm:max-w-[410px] lg:max-h-[470px] lg:max-w-[470px]" style={{ zIndex: 10, position: "relative", overflow: "visible" }}>
        <defs>
          <filter id="outerGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="hubGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="hubGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="40%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#92400e" />
          </radialGradient>
          <linearGradient id="ringGrad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.9" />
            <stop offset="33%" stopColor="#ec4899" stopOpacity="0.8" />
            <stop offset="66%" stopColor="#a855f7" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        <circle cx={CX} cy={CY} r={OUTER_R + 18} fill="none" stroke="rgba(168,85,247,0.25)" strokeWidth="28" filter="url(#outerGlow)" />
        <circle cx={CX} cy={CY} r={OUTER_R + 7} fill="none" stroke="url(#ringGrad1)" strokeWidth="9" filter="url(#outerGlow)" />
        <circle cx={CX} cy={CY} r={OUTER_R + 2} fill="none" stroke="rgba(0,0,0,0.6)" strokeWidth="3" />

        <g
          style={{
            transformBox: "fill-box",
            transformOrigin: "center center",
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? "transform 4.2s cubic-bezier(0.08, 0.82, 0.17, 1)" : "none",
          }}
        >
          {SECTORS.map((sector, i) => (
            <path key={sector.value} d={getSectorPath(i)} fill={sector.fill} stroke={sector.stroke} strokeWidth="1.5" />
          ))}

          {SECTORS.map((_, i) => {
            const startDeg = i * SECTOR_ANGLE - 90;
            const endDeg = startDeg + SECTOR_ANGLE;
            const s = toRad(startDeg);
            const e = toRad(endDeg);
            const hr = OUTER_R * 0.55;
            const hx1 = CX + hr * Math.cos(s);
            const hy1 = CY + hr * Math.sin(s);
            const hx2 = CX + hr * Math.cos(e);
            const hy2 = CY + hr * Math.sin(e);
            const xi1 = CX + INNER_R * Math.cos(s);
            const yi1 = CY + INNER_R * Math.sin(s);
            const xi2 = CX + INNER_R * Math.cos(e);
            const yi2 = CY + INNER_R * Math.sin(e);
            return <path key={`hi-${i}`} d={`M ${xi1} ${yi1} L ${hx1} ${hy1} A ${hr} ${hr} 0 0 1 ${hx2} ${hy2} L ${xi2} ${yi2} A ${INNER_R} ${INNER_R} 0 0 0 ${xi1} ${yi1} Z`} fill="rgba(255,255,255,0.06)" />;
          })}

          {SECTORS.map((_, i) => {
            const ln = getDividerLine(i);
            return <line key={`div-${i}`} x1={ln.x1} y1={ln.y1} x2={ln.x2} y2={ln.y2} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />;
          })}

          {SECTORS.map((sector, i) => {
            const pos = getTextPos(i);
            const fontSize = sector.value === "Пусто" ? 12 : sector.value.length > 2 ? 14 : 22;
            return sector.subValue ? (
              <g key={`txt-${sector.value}`}>
                <text x={pos.x} y={pos.y - 9} textAnchor="middle" dominantBaseline="middle" transform={`rotate(${pos.rotate}, ${pos.x}, ${pos.y})`} fill={sector.textColor} fontSize="20" fontWeight="900" fontFamily="system-ui, sans-serif" style={{ paintOrder: "stroke fill", stroke: "rgba(0,0,0,0.5)", strokeWidth: 3 }}>
                  {sector.value}
                </text>
                <text x={pos.x} y={pos.y + 11} textAnchor="middle" dominantBaseline="middle" transform={`rotate(${pos.rotate}, ${pos.x}, ${pos.y})`} fill={sector.textColor} fontSize="11" fontWeight="800" fontFamily="system-ui, sans-serif" style={{ paintOrder: "stroke fill", stroke: "rgba(0,0,0,0.5)", strokeWidth: 2 }}>
                  {sector.subValue}
                </text>
              </g>
            ) : (
              <text key={`txt-${sector.value}`} x={pos.x} y={pos.y} textAnchor="middle" dominantBaseline="middle" transform={`rotate(${pos.rotate}, ${pos.x}, ${pos.y})`} fill={sector.textColor} fontSize={fontSize} fontWeight="900" fontFamily="system-ui, sans-serif" style={{ paintOrder: "stroke fill", stroke: "rgba(0,0,0,0.6)", strokeWidth: 3 }}>
                {sector.value}
              </text>
            );
          })}
        </g>

        <circle cx={CX} cy={CY} r={INNER_R + 8} fill="rgba(15,23,42,0.9)" stroke="rgba(251,191,36,0.4)" strokeWidth="2" />
        <circle cx={CX} cy={CY} r={INNER_R + 3} fill="url(#hubGrad)" stroke="#fbbf24" strokeWidth="2.5" filter="url(#hubGlow)" />
        <ellipse cx={CX - 10} cy={CY - 10} rx={14} ry={10} fill="rgba(255,255,255,0.3)" transform={`rotate(-30, ${CX}, ${CY})`} />
        <circle cx={CX} cy={CY} r={8} fill="rgba(120,53,15,0.8)" stroke="rgba(251,191,36,0.6)" strokeWidth="1.5" />
        <circle cx={CX} cy={CY} r={4} fill="rgba(254,243,199,0.9)" />

        {Array.from({ length: 16 }).map((_, i) => {
          const angleDeg = i * (360 / 16) - 90;
          const sr = OUTER_R + 3;
          const sx = CX + sr * Math.cos(toRad(angleDeg));
          const sy = CY + sr * Math.sin(toRad(angleDeg));
          return <circle key={`stud-${i}`} cx={sx} cy={sy} r={3} fill={i % 2 === 0 ? "#fbbf24" : "#c084fc"} stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />;
        })}
      </svg>

      <div className="absolute bottom-0 left-1/2 h-12 w-56 -translate-x-1/2 bg-gradient-to-t from-purple-500/20 via-pink-400/10 to-transparent blur-2xl sm:h-16 sm:w-72" />
    </div>
  );
}
