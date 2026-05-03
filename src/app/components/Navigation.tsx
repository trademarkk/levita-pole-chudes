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
    { id: "dashboard", label: "Игра", icon: "◉" },
    { id: "leaderboard", label: "Лидеры", icon: "♛" },
    { id: "prizes", label: "Призы", icon: "◆" },
  ];
  const views = isManager
    ? [...playerViews, { id: "selectedRewards", label: "Выбранные призы", icon: "◇" }, { id: "manager", label: "Управление", icon: "⚙" }]
    : playerViews;

  return (
    <nav className="relative border-b-4 border-purple-400/40 bg-gradient-to-r from-slate-950 via-purple-950 to-slate-950 shadow-[0_8px_40px_rgba(168,85,247,0.5)]">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6">
        <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
          <div className="flex min-w-0 items-center gap-3 sm:gap-6">
            <div className="text-4xl drop-shadow-[0_0_20px_rgba(251,191,36,0.8)] sm:text-5xl">◉</div>
            <div className="min-w-0">
              <h1 className="mb-1 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 bg-clip-text text-2xl text-transparent sm:text-3xl lg:text-4xl" style={{ fontWeight: 900, letterSpacing: 0 }}>
                ПОЛЕ ЧУДЕС
              </h1>
              <p className="text-xs uppercase tracking-widest text-purple-300 sm:text-sm" style={{ fontWeight: 600 }}>
                {seasonTitle || "Игровой сезон"} · комната {roomCode || "------"} · {playerName}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {views.map((view) => (
              <button
                key={view.id}
                onClick={() => onViewChange(view.id)}
                className={`
                  relative overflow-hidden rounded-xl border-2 px-4 py-3 text-sm transition-all duration-300 sm:px-6 sm:py-4 sm:text-base
                  ${currentView === view.id
                    ? "scale-105 border-purple-400 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white shadow-[0_0_40px_rgba(168,85,247,0.8),0_0_20px_rgba(236,72,153,0.6)]"
                    : "border-purple-500/30 bg-gradient-to-br from-slate-900 to-purple-950 text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.2)] hover:scale-105 hover:border-purple-400/60 hover:text-white"
                  }
                `}
              >
                {currentView === view.id && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />}
                <span className="relative flex items-center gap-2" style={{ fontWeight: 700 }}>
                  <span className="text-lg sm:text-xl">{view.icon}</span>
                  {view.label}
                </span>
              </button>
            ))}
            {supergameActive && (
              <button
                onClick={() => onViewChange("supergame")}
                className="rounded-xl border-2 border-pink-400/70 bg-gradient-to-r from-pink-600 to-cyan-600 px-4 py-3 text-sm text-white shadow-[0_0_30px_rgba(236,72,153,0.7)] sm:px-6 sm:py-4 sm:text-base"
                style={{ fontWeight: 800 }}
              >
                Суперигра
              </button>
            )}
            {onLeave && (
              <button
                onClick={onLeave}
                disabled={busy}
                className="rounded-xl border-2 border-slate-500/40 bg-slate-950/60 px-4 py-3 text-sm text-slate-300 transition-all hover:border-slate-300/60 hover:text-white sm:px-5 sm:py-4 sm:text-base"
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
