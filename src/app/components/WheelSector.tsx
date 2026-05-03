interface WheelSectorProps {
  value: string;
  color: 'gold' | 'purple' | 'cyan' | 'pink' | 'empty';
  active?: boolean;
}

export function WheelSector({ value, color, active }: WheelSectorProps) {
  const colorClasses = {
    gold: 'from-amber-400 via-yellow-400 to-amber-500 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.6)]',
    purple: 'from-purple-500 via-violet-500 to-indigo-600 border-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.6)]',
    cyan: 'from-cyan-400 via-sky-400 to-blue-500 border-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.6)]',
    pink: 'from-pink-500 via-rose-500 to-pink-600 border-pink-300 shadow-[0_0_20px_rgba(236,72,153,0.6)]',
    empty: 'from-slate-700 to-slate-800 border-slate-600 shadow-[0_0_10px_rgba(0,0,0,0.4)]',
  };

  return (
    <div className={`
      relative px-5 py-3 rounded-xl border-[3px] transition-all duration-300
      bg-gradient-to-br ${colorClasses[color]}
      ${active
        ? 'scale-125 shadow-[0_0_60px_rgba(251,191,36,1),0_0_30px_rgba(251,191,36,0.8)] ring-4 ring-amber-300 z-10'
        : 'hover:scale-105'
      }
    `}>
      <div className={`absolute inset-0 rounded-xl bg-gradient-to-b from-white/30 to-transparent ${active ? 'opacity-50' : 'opacity-20'}`} />
      <span className="relative text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" style={{ fontWeight: 800, fontSize: '0.95rem' }}>
        {value}
      </span>
      {active && (
        <>
          <div className="absolute inset-0 bg-white/30 rounded-xl animate-pulse" />
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 rounded-xl blur-md opacity-60 -z-10" />
        </>
      )}
    </div>
  );
}
