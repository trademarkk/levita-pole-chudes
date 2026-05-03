interface NavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
  isManager?: boolean;
  roomCode?: string;
  seasonTitle?: string;
  playerName?: string;
  onLeave?: () => void;
  busy?: boolean;
  supergameActive?: boolean;
}

export function Navigation({
  currentView,
  onViewChange,
  isManager,
  roomCode,
  seasonTitle,
  playerName,
  onLeave,
  busy,
  supergameActive,
}: NavigationProps) {
  const playerViews = [
    { id: "dashboard", label: "Игра", icon: "🎮" },
    { id: "leaderboard", label: "Лидеры", icon: "🏆" },
    { id: "prizes", label: "Призы", icon: "🎁" },
  ];
  const views = isManager
    ? [...playerViews, { id: "selectedRewards", label: "Выбранные призы", icon: "◆" }, { id: "manager", label: "Управление", icon: "⚙" }]
    : playerViews;

  return (
    <nav className="relative bg-gradient-to-r from-slate-950 via-purple-950 to-slate-950 border-b-4 border-purple-400/40 shadow-[0_8px_40px_rgba(168,85,247,0.5)]">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 via-transparent to-transparent" />
      <div className="max-w-7xl mx-auto px-6 py-6 relative">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="text-5xl drop-shadow-[0_0_20px_rgba(251,191,36,0.8)]">🎪</div>
            <div>
              <h1 className="text-4xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 bg-clip-text text-transparent mb-1" style={{ fontWeight: 900, letterSpacing: "0.02em" }}>
                ПОЛЕ ЧУДЕС
              </h1>
              <p className="text-sm text-purple-300 uppercase tracking-widest" style={{ fontWeight: 600 }}>
                {seasonTitle || "Игровой сезон"} · комната {roomCode || "------"} · {playerName}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            {views.map((view) => (
              <button
                key={view.id}
                onClick={() => onViewChange(view.id)}
                className={`
                  px-6 py-4 rounded-xl transition-all duration-300 border-2 relative overflow-hidden
                  ${currentView === view.id
                    ? "bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white border-purple-400 shadow-[0_0_40px_rgba(168,85,247,0.8),0_0_20px_rgba(236,72,153,0.6)] scale-105"
                    : "bg-gradient-to-br from-slate-900 to-purple-950 text-purple-200 hover:text-white border-purple-500/30 hover:border-purple-400/60 hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                  }
                `}
              >
                {currentView === view.id && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />}
                <span className="relative flex items-center gap-2" style={{ fontWeight: 700 }}>
                  <span className="text-xl">{view.icon}</span>
                  {view.label}
                </span>
              </button>
            ))}
            {supergameActive && (
              <button
                onClick={() => onViewChange("supergame")}
                className="px-6 py-4 rounded-xl border-2 border-pink-400/70 bg-gradient-to-r from-pink-600 to-cyan-600 text-white shadow-[0_0_30px_rgba(236,72,153,0.7)]"
                style={{ fontWeight: 800 }}
              >
                Суперигра
              </button>
            )}
            {onLeave && (
              <button
                onClick={onLeave}
                disabled={busy}
                className="px-5 py-4 rounded-xl border-2 border-slate-500/40 bg-slate-950/60 text-slate-300 hover:text-white hover:border-slate-300/60 transition-all"
                style={{ fontWeight: 700 }}
              >
                <span className="inline-flex items-center justify-center gap-2">
                  {busy && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
                  Выйти
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
