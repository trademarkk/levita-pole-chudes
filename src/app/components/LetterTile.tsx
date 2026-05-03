interface LetterTileProps {
  letter?: string;
  revealed: boolean;
  isSpace?: boolean;
}

export function LetterTile({ letter, revealed, isSpace }: LetterTileProps) {
  if (isSpace) {
    return <div className="w-4 h-24" />;
  }

  return (
    <div className="relative group">
      {revealed && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 rounded-xl blur-2xl opacity-60 animate-pulse" />
          <div className="absolute -inset-1 bg-gradient-to-br from-amber-300 via-yellow-300 to-amber-400 rounded-xl blur-xl opacity-40" />
        </>
      )}

      <div className={`
        relative w-16 h-24 rounded-xl flex items-center justify-center transition-all duration-700
        ${revealed
          ? 'bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-500 shadow-[0_0_60px_rgba(251,191,36,0.8),0_0_30px_rgba(251,191,36,0.6),inset_0_2px_20px_rgba(255,255,255,0.3)] border-4 border-amber-200/50'
          : 'bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 shadow-[inset_0_2px_8px_rgba(0,0,0,0.8),0_4px_20px_rgba(0,0,0,0.5)] border-4 border-slate-700/50'
        }
      `}>
        <div className={`absolute inset-0 rounded-xl ${revealed ? 'bg-gradient-to-b from-white/20 to-transparent' : 'bg-gradient-to-b from-slate-700/30 to-transparent'}`} />

        <span className={`
          relative transition-all duration-700 uppercase z-10
          ${revealed
            ? 'text-slate-900 text-5xl scale-100 opacity-100 drop-shadow-[0_2px_4px_rgba(255,255,255,0.5)]'
            : 'text-transparent text-5xl scale-0 opacity-0'
          }
        `} style={{ fontWeight: 900, letterSpacing: '-0.02em' }}>
          {letter}
        </span>

        {!revealed && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-1 bg-slate-600 rounded-full" />
          </div>
        )}
      </div>
    </div>
  );
}
