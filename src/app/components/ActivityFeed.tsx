export interface ActivityItem {
  id: string;
  player: string;
  action: string;
  points?: number;
  spinCount?: number;
  timestamp: string;
  type: "spin" | "guess" | "solve" | "sale" | "spins";
}

interface ActivityFeedProps {
  items: ActivityItem[];
}

export function ActivityFeed({ items }: ActivityFeedProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case "spin": return "🎰";
      case "guess": return "💡";
      case "solve": return "🎉";
      case "sale": return "💰";
      case "spins": return "🎡";
      default: return "⭐";
    }
  };

  const getColorStyle = (type: string) => {
    switch (type) {
      case "spin": return { border: "border-purple-400/50", bg: "from-slate-900 via-purple-950 to-slate-900", glow: "0_0_20px_rgba(168,85,247,0.4),inset_0_2px_10px_rgba(168,85,247,0.1)", badgeBg: "bg-purple-500/20 border-purple-400/40", badgeText: "text-purple-300" };
      case "guess": return { border: "border-cyan-400/50", bg: "from-slate-900 via-cyan-950 to-slate-900", glow: "0_0_20px_rgba(34,211,238,0.4),inset_0_2px_10px_rgba(34,211,238,0.1)", badgeBg: "bg-cyan-500/20 border-cyan-400/40", badgeText: "text-cyan-300" };
      case "solve": return { border: "border-amber-400/50", bg: "from-slate-900 via-amber-950 to-slate-900", glow: "0_0_20px_rgba(251,191,36,0.4),inset_0_2px_10px_rgba(251,191,36,0.1)", badgeBg: "bg-amber-500/20 border-amber-400/40", badgeText: "text-amber-300" };
      case "sale": return { border: "border-pink-400/50", bg: "from-slate-900 via-pink-950 to-slate-900", glow: "0_0_20px_rgba(236,72,153,0.4),inset_0_2px_10px_rgba(236,72,153,0.1)", badgeBg: "bg-pink-500/20 border-pink-400/40", badgeText: "text-pink-300" };
      case "spins": return { border: "border-teal-400/50", bg: "from-slate-900 via-teal-950 to-slate-900", glow: "0_0_20px_rgba(20,184,166,0.4),inset_0_2px_10px_rgba(20,184,166,0.1)", badgeBg: "bg-teal-500/20 border-teal-400/40", badgeText: "text-teal-300" };
      default: return { border: "border-gray-400/50", bg: "from-slate-900 to-slate-900", glow: "0_0_10px_rgba(100,100,100,0.3)", badgeBg: "bg-gray-500/20 border-gray-400/40", badgeText: "text-gray-300" };
    }
  };

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-purple-500/20 rounded-2xl blur-xl" />
      <div className="relative overflow-hidden rounded-2xl border-2 border-purple-500/40 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-5 shadow-[0_0_40px_rgba(168,85,247,0.4),inset_0_2px_20px_rgba(168,85,247,0.05)] sm:border-3 sm:p-6">
        <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent rounded-t-2xl" />
        <h3 className="relative text-xl bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent mb-5 uppercase tracking-widest" style={{ fontWeight: 800 }}>
          Последние события
        </h3>

        <div className="relative space-y-3 max-h-[600px] overflow-y-auto pr-2" style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(168, 85, 247, 0.5) rgba(100, 100, 100, 0.1)" }}>
          {items.length === 0 && <p className="text-purple-300/70 text-sm">События появятся после первых ходов.</p>}
          {items.map((item) => {
            const cs = getColorStyle(item.type);
            return (
              <div key={item.id} className={`group relative overflow-hidden rounded-xl border-2 p-3 transition-all duration-300 hover:scale-[1.02] sm:p-4 ${cs.border} bg-gradient-to-br ${cs.bg}`} style={{ boxShadow: cs.glow }}>
                <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/5 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <div className="text-2xl drop-shadow-[0_0_10px_currentColor] flex-shrink-0">{getIcon(item.type)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm mb-1" style={{ fontWeight: 600 }}>{item.player}</p>
                    <p className="text-gray-400 text-xs leading-snug">{item.action}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 sm:flex-shrink-0">
                    {item.type === "spins" && item.spinCount !== undefined && (
                      <div className={`px-3 py-1.5 rounded-lg border ${cs.badgeBg} flex items-center gap-1.5`}>
                        <span className="text-sm">🎡</span>
                        <span className={`${cs.badgeText} text-sm`} style={{ fontWeight: 800 }}>{item.spinCount}</span>
                      </div>
                    )}
                    {item.points !== undefined && item.type !== "spins" && (
                      <div className="px-3 py-1 bg-amber-500/20 rounded-lg border border-amber-400/40">
                        <span className="text-amber-300 text-sm" style={{ fontWeight: 700 }}>+{item.points}</span>
                      </div>
                    )}
                    <div className="text-xs text-gray-500 whitespace-nowrap">{item.timestamp}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
