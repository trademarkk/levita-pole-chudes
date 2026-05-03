interface PlayerCardProps {
  name: string;
  rank: number;
  points: number;
  sales: number;
  salesAmount?: number;
  openedLetters?: number;
  successfulGuesses: number;
  isTopPlayer?: boolean;
}

export function PlayerCard({ name, rank, points, sales, salesAmount = 0, openedLetters = 0, isTopPlayer }: PlayerCardProps) {
  const rankColors = [
    { bg: "from-amber-400 via-yellow-300 to-amber-500", border: "border-amber-300", glow: "rgba(251,191,36,0.8)" },
    { bg: "from-slate-300 via-gray-200 to-slate-400", border: "border-slate-300", glow: "rgba(203,213,225,0.6)" },
    { bg: "from-orange-600 via-amber-700 to-orange-800", border: "border-orange-500", glow: "rgba(234,88,12,0.6)" },
    { bg: "from-purple-500 via-violet-500 to-purple-600", border: "border-purple-400", glow: "rgba(168,85,247,0.5)" },
  ];

  const rankStyle = rankColors[Math.min(rank - 1, rankColors.length - 1)];

  return (
    <div className="relative group">
      {isTopPlayer && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/40 via-yellow-400/40 to-amber-500/40 rounded-3xl blur-3xl group-hover:blur-[60px] transition-all duration-500 animate-pulse" />
          <div className="absolute -inset-2 bg-gradient-to-r from-amber-400/30 via-yellow-300/30 to-amber-500/30 rounded-3xl blur-2xl opacity-60" />
        </>
      )}

      <div
        className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-500 group-hover:scale-[1.02] sm:rounded-3xl sm:border-4 ${
          isTopPlayer
            ? "bg-gradient-to-br from-slate-950 via-amber-950 to-slate-950 border-amber-400/60 shadow-[0_0_80px_rgba(251,191,36,0.6),0_0_40px_rgba(251,191,36,0.4),inset_0_2px_40px_rgba(251,191,36,0.1)]"
            : "bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 border-purple-500/40 shadow-[0_0_40px_rgba(168,85,247,0.3),inset_0_2px_20px_rgba(168,85,247,0.05)]"
        }`}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${isTopPlayer ? "from-amber-400/10 via-transparent to-purple-500/10" : "from-purple-500/10 via-transparent to-cyan-500/10"} opacity-50`} />
        <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent" />

        <div className="relative p-5 sm:p-6 lg:p-8">
          <div
            className={`absolute -right-2 -top-2 z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 bg-gradient-to-br ${rankStyle.bg} ${rankStyle.border} sm:-right-4 sm:-top-4 sm:h-16 sm:w-16 sm:border-4 lg:h-20 lg:w-20`}
            style={{ boxShadow: `0 0 40px ${rankStyle.glow}, 0 0 20px ${rankStyle.glow}, inset 0 2px 10px rgba(255,255,255,0.3)` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-full" />
            <span className="relative text-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] sm:text-xl lg:text-2xl" style={{ fontWeight: 900 }}>
              {rank === 1 ? "♛" : `#${rank}`}
            </span>
          </div>

          <div className="mb-5 pr-10 sm:mb-6 sm:pr-12">
            <h3 className={`mb-2 text-xl sm:text-2xl ${isTopPlayer ? "bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent" : "text-white"}`} style={{ fontWeight: 800 }}>
              {name}
            </h3>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isTopPlayer ? "bg-amber-400" : "bg-purple-400"} shadow-[0_0_8px_currentColor] animate-pulse`} />
              <p className={`text-sm uppercase tracking-wider ${isTopPlayer ? "text-amber-300" : "text-purple-300"}`} style={{ fontWeight: 600 }}>
                Игрок
              </p>
            </div>
          </div>

          <div
            className={`mb-5 rounded-2xl border-2 p-4 sm:mb-6 sm:p-5 lg:p-6 ${isTopPlayer ? "bg-gradient-to-br from-amber-500/20 to-yellow-600/20 border-amber-400/40" : "bg-gradient-to-br from-purple-500/20 to-indigo-600/20 border-purple-400/40"}`}
            style={{ boxShadow: isTopPlayer ? "0 0 30px rgba(251,191,36,0.3), inset 0 2px 20px rgba(251,191,36,0.1)" : "0 0 20px rgba(168,85,247,0.2), inset 0 2px 20px rgba(168,85,247,0.05)" }}
          >
            <p className={`text-xs uppercase tracking-widest mb-2 ${isTopPlayer ? "text-amber-300" : "text-purple-300"}`} style={{ fontWeight: 600 }}>
              Очки
            </p>
            <div className={`text-4xl sm:text-5xl lg:text-6xl ${isTopPlayer ? "bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent" : "text-purple-200"}`} style={{ fontWeight: 900 }}>
              {points}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-xl border-2 border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 p-3 shadow-[0_0_20px_rgba(34,211,238,0.2),inset_0_2px_10px_rgba(34,211,238,0.1)] sm:p-4">
              <div className="mb-2 text-3xl text-cyan-300 sm:text-4xl" style={{ fontWeight: 800 }}>
                {sales}
              </div>
              <p className="text-xs text-cyan-200 uppercase tracking-wide" style={{ fontWeight: 600 }}>
                продаж
              </p>
              <p className="text-[11px] text-cyan-100/75 mt-1">{salesAmount.toLocaleString("ru-RU")} ₽</p>
            </div>
            <div className="rounded-xl border-2 border-pink-400/40 bg-gradient-to-br from-pink-500/20 to-rose-600/20 p-3 shadow-[0_0_20px_rgba(236,72,153,0.2),inset_0_2px_10px_rgba(236,72,153,0.1)] sm:p-4">
              <div className="mb-2 text-3xl text-pink-300 sm:text-4xl" style={{ fontWeight: 800 }}>
                {openedLetters}
              </div>
              <p className="text-xs text-pink-200 uppercase tracking-wide" style={{ fontWeight: 600 }}>
                Открыто букв
              </p>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ transform: "translateX(-100%) rotate(45deg)" }} />
      </div>
    </div>
  );
}
