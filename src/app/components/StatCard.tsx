interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: string;
  color?: 'gold' | 'purple' | 'cyan' | 'pink';
}

export function StatCard({ title, value, subtitle, icon, color = 'purple' }: StatCardProps) {
  const colorClasses = {
    gold: {
      bg: 'from-slate-950 via-amber-950 to-slate-950',
      border: 'border-amber-400/60',
      glow: '0_0_40px_rgba(251,191,36,0.5),0_0_20px_rgba(251,191,36,0.3),inset_0_2px_20px_rgba(251,191,36,0.08)',
      text: 'from-amber-200 via-yellow-100 to-amber-200',
      iconBg: 'from-amber-400 to-yellow-500',
      subtitleColor: 'text-amber-400/70',
    },
    purple: {
      bg: 'from-slate-950 via-purple-950 to-slate-950',
      border: 'border-purple-400/60',
      glow: '0_0_40px_rgba(168,85,247,0.5),0_0_20px_rgba(168,85,247,0.3),inset_0_2px_20px_rgba(168,85,247,0.08)',
      text: 'from-purple-200 via-violet-100 to-purple-200',
      iconBg: 'from-purple-500 to-indigo-600',
      subtitleColor: 'text-purple-400/70',
    },
    cyan: {
      bg: 'from-slate-950 via-cyan-950 to-slate-950',
      border: 'border-cyan-400/60',
      glow: '0_0_40px_rgba(34,211,238,0.5),0_0_20px_rgba(34,211,238,0.3),inset_0_2px_20px_rgba(34,211,238,0.08)',
      text: 'from-cyan-200 via-sky-100 to-cyan-200',
      iconBg: 'from-cyan-400 to-blue-500',
      subtitleColor: 'text-cyan-400/70',
    },
    pink: {
      bg: 'from-slate-950 via-pink-950 to-slate-950',
      border: 'border-pink-400/60',
      glow: '0_0_40px_rgba(236,72,153,0.5),0_0_20px_rgba(236,72,153,0.3),inset_0_2px_20px_rgba(236,72,153,0.08)',
      text: 'from-pink-200 via-rose-100 to-pink-200',
      iconBg: 'from-pink-500 to-rose-600',
      subtitleColor: 'text-pink-400/70',
    },
  };

  const style = colorClasses[color];

  return (
    <div className="relative group">
      <div className={`absolute inset-0 bg-gradient-to-br ${style.bg} rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-300`} />

      <div className={`
        relative rounded-2xl border-2 bg-gradient-to-br ${style.bg} ${style.border} p-5 sm:border-3 sm:p-6 lg:p-7
        hover:scale-105 transition-all duration-300 overflow-hidden
      `} style={{ boxShadow: style.glow }}>
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/5 to-transparent" />

        <div className="relative">
          <div className="mb-4 flex items-start justify-between sm:mb-5">
            <p className="text-xs text-gray-300 uppercase tracking-widest pr-2 leading-relaxed" style={{ fontWeight: 600 }}>{title}</p>
            {icon && (
              <div className={`relative flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-white/20 bg-gradient-to-br ${style.iconBg} sm:h-12 sm:w-12`}
                style={{ boxShadow: '0 0 20px rgba(255,255,255,0.1)' }}>
                <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-xl" />
                <span className="relative text-xl drop-shadow-lg sm:text-2xl">{icon}</span>
              </div>
            )}
          </div>

          <div className={`mb-3 bg-gradient-to-r ${style.text} bg-clip-text text-3xl text-transparent sm:text-4xl lg:text-5xl`}
            style={{ fontWeight: 900, letterSpacing: 0 }}>
            {value}
          </div>

          {subtitle && (
            <p className={`text-xs uppercase tracking-wide ${style.subtitleColor}`} style={{ fontWeight: 600 }}>{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
