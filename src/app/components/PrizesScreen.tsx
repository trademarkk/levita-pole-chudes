import { useState } from 'react';

interface Prize {
  id: number;
  icon: string;
  name: string;
  valueRub: number;
  points: number;
  description: string;
  theme: {
    bg: string;
    border: string;
    glow: string;
    badgeBg: string;
    badgeText: string;
    btnGrad: string;
    btnGlow: string;
    accentText: string;
  };
}

const PRIZES: Prize[] = [
  {
    id: 1,
    icon: '📱',
    name: '300 ₽ на телефон',
    valueRub: 300,
    points: 100,
    description: 'Пополнение баланса мобильного',
    theme: {
      bg: 'from-slate-950 via-blue-950 to-slate-950',
      border: 'border-cyan-400/50',
      glow: '0_0_50px_rgba(34,211,238,0.35),0_0_25px_rgba(34,211,238,0.2),inset_0_2px_30px_rgba(34,211,238,0.06)',
      badgeBg: 'bg-cyan-500/15 border-cyan-400/40',
      badgeText: 'text-cyan-300',
      btnGrad: 'from-cyan-600 to-blue-700',
      btnGlow: '0_0_25px_rgba(34,211,238,0.6)',
      accentText: 'from-cyan-200 via-sky-100 to-cyan-200',
    },
  },
  {
    id: 2,
    icon: '🛍️',
    name: '500 ₽ на Wildberries',
    valueRub: 500,
    points: 150,
    description: 'Сертификат маркетплейса',
    theme: {
      bg: 'from-slate-950 via-violet-950 to-slate-950',
      border: 'border-purple-400/50',
      glow: '0_0_50px_rgba(168,85,247,0.35),0_0_25px_rgba(168,85,247,0.2),inset_0_2px_30px_rgba(168,85,247,0.06)',
      badgeBg: 'bg-purple-500/15 border-purple-400/40',
      badgeText: 'text-purple-300',
      btnGrad: 'from-purple-600 to-violet-700',
      btnGlow: '0_0_25px_rgba(168,85,247,0.6)',
      accentText: 'from-purple-200 via-violet-100 to-purple-200',
    },
  },
  {
    id: 3,
    icon: '💅',
    name: 'Маникюр 1 000 ₽',
    valueRub: 1000,
    points: 300,
    description: 'Сертификат в салон красоты',
    theme: {
      bg: 'from-slate-950 via-pink-950 to-slate-950',
      border: 'border-pink-400/50',
      glow: '0_0_50px_rgba(236,72,153,0.35),0_0_25px_rgba(236,72,153,0.2),inset_0_2px_30px_rgba(236,72,153,0.06)',
      badgeBg: 'bg-pink-500/15 border-pink-400/40',
      badgeText: 'text-pink-300',
      btnGrad: 'from-pink-600 to-rose-700',
      btnGlow: '0_0_25px_rgba(236,72,153,0.6)',
      accentText: 'from-pink-200 via-rose-100 to-pink-200',
    },
  },
  {
    id: 4,
    icon: '💆',
    name: 'Массаж 1 000 ₽',
    valueRub: 1000,
    points: 350,
    description: 'Расслабляющий сеанс в студии',
    theme: {
      bg: 'from-slate-950 via-amber-950 to-slate-950',
      border: 'border-amber-400/50',
      glow: '0_0_50px_rgba(251,191,36,0.35),0_0_25px_rgba(251,191,36,0.2),inset_0_2px_30px_rgba(251,191,36,0.06)',
      badgeBg: 'bg-amber-500/15 border-amber-400/40',
      badgeText: 'text-amber-300',
      btnGrad: 'from-amber-500 to-yellow-600',
      btnGlow: '0_0_25px_rgba(251,191,36,0.6)',
      accentText: 'from-amber-200 via-yellow-100 to-amber-200',
    },
  },
  {
    id: 5,
    icon: '🌴',
    name: 'Дополнительный выходной',
    valueRub: 0,
    points: 500,
    description: 'Оплачиваемый день отдыха',
    theme: {
      bg: 'from-slate-950 via-teal-950 to-slate-950',
      border: 'border-teal-400/50',
      glow: '0_0_50px_rgba(20,184,166,0.35),0_0_25px_rgba(20,184,166,0.2),inset_0_2px_30px_rgba(20,184,166,0.06)',
      badgeBg: 'bg-teal-500/15 border-teal-400/40',
      badgeText: 'text-teal-300',
      btnGrad: 'from-teal-600 to-emerald-700',
      btnGlow: '0_0_25px_rgba(20,184,166,0.6)',
      accentText: 'from-teal-200 via-emerald-100 to-teal-200',
    },
  },
  {
    id: 6,
    icon: '✨',
    name: 'Сертификат 2 000 ₽',
    valueRub: 2000,
    points: 600,
    description: 'Любой сертификат по выбору',
    theme: {
      bg: 'from-slate-950 via-yellow-950 to-slate-950',
      border: 'border-yellow-400/60',
      glow: '0_0_60px_rgba(234,179,8,0.4),0_0_30px_rgba(234,179,8,0.25),inset_0_2px_30px_rgba(234,179,8,0.08)',
      badgeBg: 'bg-yellow-500/15 border-yellow-400/40',
      badgeText: 'text-yellow-300',
      btnGrad: 'from-yellow-500 to-amber-600',
      btnGlow: '0_0_30px_rgba(234,179,8,0.7)',
      accentText: 'from-yellow-200 via-amber-100 to-yellow-200',
    },
  },
];

const PLAYER_POINTS = 450;
const CAP_RUB = 2000;

interface PrizesScreenProps {
  playerPoints?: number;
}

export function PrizesScreen({ playerPoints = PLAYER_POINTS }: PrizesScreenProps) {
  const [redeemedIds, setRedeemedIds] = useState<Set<number>>(new Set());
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const totalRedeemedValue = PRIZES
    .filter(p => redeemedIds.has(p.id))
    .reduce((sum, p) => sum + p.valueRub, 0);

  const capUsedPercent = Math.min((totalRedeemedValue / CAP_RUB) * 100, 100);

  const canAfford = (prize: Prize) => playerPoints >= prize.points;
  const isRedeemed = (id: number) => redeemedIds.has(id);
  const wouldExceedCap = (prize: Prize) => totalRedeemedValue + prize.valueRub > CAP_RUB;

  const handleRedeem = (prize: Prize) => {
    if (confirmId === prize.id) {
      setRedeemedIds(prev => new Set([...prev, prize.id]));
      setConfirmId(null);
    } else {
      setConfirmId(prize.id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/15 to-transparent blur-3xl" />
        <div className="relative inline-block">
          <div className="text-8xl mb-4 drop-shadow-[0_0_30px_rgba(251,191,36,0.8)]">🎁</div>
          <h2 className="text-7xl bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent mb-4 uppercase tracking-wide" style={{ fontWeight: 900 }}>
            Магазин призов
          </h2>
          <div className="w-48 h-1 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full shadow-[0_0_20px_rgba(251,191,36,0.6)]" />
        </div>
        <p className="relative text-purple-300 text-xl mt-5 uppercase tracking-widest" style={{ fontWeight: 600 }}>
          Обменивай очки на настоящие награды
        </p>
      </div>

      {/* Personal stats + cap bar */}
      <div className="grid grid-cols-2 gap-6 mb-10">
        {/* My points */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-pink-500/10 to-purple-500/20 rounded-2xl blur-xl" />
          <div className="relative bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-2xl p-6 border-2 border-purple-400/50 shadow-[0_0_40px_rgba(168,85,247,0.4)]">
            <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent rounded-t-2xl" />
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-xs text-purple-300 uppercase tracking-widest mb-2" style={{ fontWeight: 600 }}>Мои игровые очки</p>
                <div className="text-5xl bg-gradient-to-r from-purple-200 via-pink-100 to-purple-200 bg-clip-text text-transparent" style={{ fontWeight: 900 }}>
                  {playerPoints}
                </div>
                <p className="text-xs text-purple-400/70 mt-2 uppercase tracking-wide" style={{ fontWeight: 600 }}>доступно для обмена</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center border-2 border-white/20 shadow-[0_0_30px_rgba(168,85,247,0.5)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
                <span className="relative text-3xl">⭐</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2000₽ cap tracker */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-yellow-500/10 to-amber-500/20 rounded-2xl blur-xl" />
          <div className="relative bg-gradient-to-br from-slate-900 via-amber-950 to-slate-900 rounded-2xl p-6 border-2 border-amber-400/50 shadow-[0_0_40px_rgba(251,191,36,0.35)]">
            <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent rounded-t-2xl" />
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs text-amber-300 uppercase tracking-widest mb-1" style={{ fontWeight: 600 }}>Личный лимит наград</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl bg-gradient-to-r from-amber-200 to-yellow-100 bg-clip-text text-transparent" style={{ fontWeight: 900 }}>
                      {totalRedeemedValue.toLocaleString('ru')} ₽
                    </span>
                    <span className="text-amber-400/70 text-sm" style={{ fontWeight: 600 }}>/ {CAP_RUB.toLocaleString('ru')} ₽</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center border-2 border-amber-200/30 shadow-[0_0_25px_rgba(251,191,36,0.5)] relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-full" />
                    <span className="relative text-2xl">🏅</span>
                  </div>
                </div>
              </div>
              {/* Progress bar */}
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden border border-amber-400/20">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 rounded-full transition-all duration-700 relative overflow-hidden"
                  style={{ width: `${capUsedPercent}%`, boxShadow: '0 0 10px rgba(251,191,36,0.7)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
                </div>
              </div>
              <p className="text-xs text-amber-400/60 mt-2 uppercase tracking-wide" style={{ fontWeight: 600 }}>
                {totalRedeemedValue === 0
                  ? 'Ни один приз ещё не выбран'
                  : `Использовано ${capUsedPercent.toFixed(0)}% от лимита`}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Prize cards grid */}
      <div className="grid grid-cols-3 gap-7">
        {PRIZES.map((prize) => {
          const affordable = canAfford(prize);
          const redeemed = isRedeemed(prize.id);
          const exceedsCap = wouldExceedCap(prize) && !redeemed;
          const locked = !affordable || exceedsCap;
          const isConfirming = confirmId === prize.id;

          return (
            <div key={prize.id} className="relative group">
              {/* Outer glow */}
              {affordable && !redeemed && (
                <div className={`absolute -inset-1 bg-gradient-to-br ${prize.theme.bg} rounded-3xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-500`} />
              )}

              <div className={`
                relative rounded-3xl border-3 overflow-hidden transition-all duration-500
                ${affordable && !redeemed ? `bg-gradient-to-br ${prize.theme.bg} ${prize.theme.border} group-hover:scale-[1.03]` : ''}
                ${redeemed ? 'bg-gradient-to-br from-slate-900 to-slate-950 border-emerald-400/50' : ''}
                ${!affordable && !redeemed ? 'bg-gradient-to-br from-slate-950 to-slate-900 border-slate-600/30 opacity-60' : ''}
              `}
                style={{ boxShadow: affordable && !redeemed ? prize.theme.glow : 'none' }}
              >
                {/* Top shine */}
                <div className="absolute top-0 left-0 right-0 h-1/4 bg-gradient-to-b from-white/8 to-transparent" />

                {/* Redeemed overlay */}
                {redeemed && (
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/80 to-slate-950/80 z-10 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl mb-3 drop-shadow-[0_0_20px_rgba(52,211,153,0.8)]">✅</div>
                      <p className="text-emerald-300 uppercase tracking-widest" style={{ fontWeight: 800 }}>Обменяно!</p>
                    </div>
                  </div>
                )}

                {/* Locked overlay for insufficient points */}
                {!affordable && !redeemed && (
                  <div className="absolute inset-0 bg-slate-950/40 z-10 flex items-end justify-center pb-4">
                    <div className="px-4 py-2 bg-slate-800/80 rounded-xl border border-slate-600/50 flex items-center gap-2">
                      <span className="text-base">🔒</span>
                      <span className="text-slate-400 text-xs uppercase tracking-wide" style={{ fontWeight: 700 }}>
                        Не хватает {prize.points - playerPoints} очков
                      </span>
                    </div>
                  </div>
                )}

                {/* Exceeds cap overlay */}
                {affordable && exceedsCap && !redeemed && (
                  <div className="absolute inset-0 bg-slate-950/40 z-10 flex items-end justify-center pb-4">
                    <div className="px-4 py-2 bg-amber-900/60 rounded-xl border border-amber-500/40 flex items-center gap-2">
                      <span className="text-base">⚠️</span>
                      <span className="text-amber-300 text-xs uppercase tracking-wide" style={{ fontWeight: 700 }}>
                        Превышает лимит 2000 ₽
                      </span>
                    </div>
                  </div>
                )}

                <div className="relative p-7">
                  {/* Icon */}
                  <div className="flex items-start justify-between mb-5">
                    <div className={`
                      w-20 h-20 rounded-2xl flex items-center justify-center text-4xl relative overflow-hidden
                      ${affordable ? `bg-gradient-to-br ${prize.theme.bg} border-2 ${prize.theme.border}` : 'bg-slate-800 border-2 border-slate-600/30'}
                    `}
                      style={affordable ? { boxShadow: prize.theme.glow.split(',')[0] } : {}}
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-white/15 to-transparent" />
                      <span className="relative drop-shadow-lg">{prize.icon}</span>
                    </div>

                    {/* Value badge */}
                    {prize.valueRub > 0 && (
                      <div className={`px-3 py-2 rounded-xl border ${affordable ? `${prize.theme.badgeBg} ${prize.theme.badgeText}` : 'bg-slate-800/50 border-slate-600/30 text-slate-500'}`}>
                        <p className="text-xs uppercase tracking-wide mb-0.5" style={{ fontWeight: 600 }}>ценность</p>
                        <p className="text-lg" style={{ fontWeight: 900 }}>{prize.valueRub.toLocaleString('ru')} ₽</p>
                      </div>
                    )}
                    {prize.valueRub === 0 && (
                      <div className={`px-3 py-2 rounded-xl border ${affordable ? `${prize.theme.badgeBg} ${prize.theme.badgeText}` : 'bg-slate-800/50 border-slate-600/30 text-slate-500'}`}>
                        <p className="text-xs uppercase tracking-wide mb-0.5" style={{ fontWeight: 600 }}>бонус</p>
                        <p className="text-sm" style={{ fontWeight: 900 }}>1 день</p>
                      </div>
                    )}
                  </div>

                  {/* Name & description */}
                  <div className="mb-5">
                    <h3 className={`text-xl mb-1.5 ${affordable ? `bg-gradient-to-r ${prize.theme.accentText} bg-clip-text text-transparent` : 'text-slate-500'}`}
                      style={{ fontWeight: 800 }}>
                      {prize.name}
                    </h3>
                    <p className={`text-sm ${affordable ? 'text-gray-400' : 'text-slate-600'}`}>{prize.description}</p>
                  </div>

                  {/* Points cost */}
                  <div className={`flex items-center gap-3 p-4 rounded-xl border mb-5 ${affordable ? `${prize.theme.badgeBg}` : 'bg-slate-800/30 border-slate-700/30'}`}>
                    <span className={`text-xl ${affordable ? '' : 'grayscale opacity-50'}`}>⭐</span>
                    <div>
                      <p className={`text-xs uppercase tracking-wide mb-0.5 ${affordable ? 'text-gray-400' : 'text-slate-600'}`} style={{ fontWeight: 600 }}>стоимость</p>
                      <p className={`text-2xl ${affordable ? prize.theme.badgeText : 'text-slate-500'}`} style={{ fontWeight: 900 }}>
                        {prize.points} очков
                      </p>
                    </div>
                    {affordable && (
                      <div className="ml-auto">
                        <div className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/40">
                          <span className="text-emerald-400 text-xs uppercase tracking-wider" style={{ fontWeight: 800 }}>Доступно</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  {!redeemed && !locked && (
                    <button
                      onClick={() => handleRedeem(prize)}
                      className={`w-full py-4 rounded-xl text-white relative overflow-hidden group/btn transition-all duration-300 hover:scale-105`}
                      style={{
                        background: isConfirming
                          ? 'linear-gradient(135deg, #059669, #047857)'
                          : `linear-gradient(135deg, ${getGradientColors(prize.theme.btnGrad)})`,
                        boxShadow: isConfirming ? '0 0 25px rgba(5,150,105,0.6)' : prize.theme.btnGlow,
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                      <span className="relative flex items-center justify-center gap-2" style={{ fontWeight: 800 }}>
                        {isConfirming ? (
                          <>
                            <span className="text-lg">✓</span>
                            Подтвердить обмен
                          </>
                        ) : (
                          <>
                            <span className="text-lg">🎁</span>
                            Обменять
                          </>
                        )}
                      </span>
                    </button>
                  )}

                  {!redeemed && locked && (
                    <div className="w-full py-4 rounded-xl bg-slate-800/50 border border-slate-600/30 flex items-center justify-center gap-2">
                      <span className="text-slate-500 text-base">🔒</span>
                      <span className="text-slate-500 text-sm uppercase tracking-wide" style={{ fontWeight: 700 }}>Недоступно</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom cap reminder */}
      <div className="mt-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-amber-500/10 rounded-2xl blur-xl" />
        <div className="relative bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900 rounded-2xl p-6 border border-amber-400/30 flex items-center gap-5">
          <div className="text-4xl drop-shadow-[0_0_15px_rgba(251,191,36,0.6)]">💡</div>
          <div>
            <p className="text-amber-200 mb-1" style={{ fontWeight: 700 }}>Важно знать</p>
            <p className="text-gray-400 text-sm">Максимальная сумма наград на одного сотрудника составляет <span className="text-amber-300" style={{ fontWeight: 700 }}>2 000 ₽</span> за сезон. Выбирай призы с умом — комбинируй несколько или возьми один большой!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function getGradientColors(gradClass: string): string {
  const map: Record<string, string> = {
    'from-cyan-600 to-blue-700': '#0891b2, #1d4ed8',
    'from-purple-600 to-violet-700': '#9333ea, #6d28d9',
    'from-pink-600 to-rose-700': '#db2777, #be123c',
    'from-amber-500 to-yellow-600': '#f59e0b, #ca8a04',
    'from-teal-600 to-emerald-700': '#0d9488, #047857',
    'from-yellow-500 to-amber-600': '#eab308, #d97706',
  };
  return map[gradClass] || '#6d28d9, #9333ea';
}