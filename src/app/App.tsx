import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { PhraseBoard } from './components/PhraseBoard';
import { GameWheel } from './components/GameWheel';
import { PlayerCard } from './components/PlayerCard';
import { StatCard } from './components/StatCard';
import { ActivityFeed } from './components/ActivityFeed';
import { PrizesScreen } from './components/PrizesScreen';
import type { ActivityItem } from './components/ActivityFeed';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [isManager] = useState(true);
  const [spinning, setSpinning] = useState(false);
  const [wheelResult, setWheelResult] = useState<string | undefined>();
  const [selectedLetter, setSelectedLetter] = useState('');
  const [revealedLetters, setRevealedLetters] = useState(new Set(['Б', 'Л', 'Т']));

  const currentPhrase = "БАЛЕТ ЭТО ИСКУССТВО";

  const players = [
    { id: 1, name: 'Анна Петрова', rank: 1, points: 450, sales: 12, successfulGuesses: 8 },
    { id: 2, name: 'Мария Смирнова', rank: 2, points: 380, sales: 10, successfulGuesses: 7 },
    { id: 3, name: 'Елена Иванова', rank: 3, points: 320, sales: 8, successfulGuesses: 6 },
    { id: 4, name: 'Ольга Козлова', rank: 4, points: 280, sales: 7, successfulGuesses: 5 },
  ];

  const activities: ActivityItem[] = [
    { id: '1', player: 'Анна Петрова', action: 'Назвала букву «Б» — правильно!', points: 40, timestamp: '2 мин назад', type: 'guess' },
    { id: '2', player: 'Алина Козлова', action: 'Доступно прокруток на сегодня', spinCount: 2, timestamp: '5 мин назад', type: 'spins' },
    { id: '3', player: 'Мария Смирнова', action: 'Крутила барабан — выпало «x2»', timestamp: '8 мин назад', type: 'spin' },
    { id: '4', player: 'Марина Петрова', action: 'Совершила продажу — получила право на прокрутку', spinCount: 1, timestamp: '14 мин назад', type: 'spins' },
    { id: '5', player: 'Елена Иванова', action: 'Совершила продажу', points: 50, timestamp: '20 мин назад', type: 'sale' },
    { id: '6', player: 'Анна Петрова', action: 'Назвала букву «Л»', points: 60, timestamp: '28 мин назад', type: 'guess' },
    { id: '7', player: 'Полина Андреева', action: 'Использовала ход, осталось прокруток', spinCount: 0, timestamp: '35 мин назад', type: 'spins' },
    { id: '8', player: 'Ольга Козлова', action: 'Разгадала фразу!', points: 100, timestamp: '1 час назад', type: 'solve' },
  ];

  const handleSpin = () => {
    setSpinning(true);
    setWheelResult(undefined);
    setTimeout(() => {
      const results = ['50', '40', '30', '20', '10', 'x2', '+1 буква', 'Пусто'];
      setWheelResult(results[Math.floor(Math.random() * results.length)]);
      setSpinning(false);
    }, 4300);
  };

  const handleGuessLetter = () => {
    if (selectedLetter && currentPhrase.toUpperCase().includes(selectedLetter.toUpperCase())) {
      setRevealedLetters(new Set([...revealedLetters, selectedLetter.toUpperCase()]));
    }
    setSelectedLetter('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden">
      {/* Ambient background effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-pink-900/20 via-transparent to-transparent" />
      <div className="fixed top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10">
        <Navigation
          currentView={currentView}
          onViewChange={setCurrentView}
          isManager={isManager}
        />

        {/* ── DASHBOARD ── */}
        {currentView === 'dashboard' && (
          <div className="max-w-7xl mx-auto px-6 py-12">
            {/* Stat cards — 3 cards, team score removed */}
            <div className="grid grid-cols-3 gap-6 mb-12">
              <StatCard title="Мои очки" value="450" icon="⭐" color="gold" subtitle="личный счёт" />
              <StatCard title="Активных игроков" value="12" icon="👥" color="cyan" subtitle="в команде" />
              <StatCard title="До суперигры" value="14 дн" icon="⏳" color="pink" subtitle="осталось" />
            </div>

            <div className="grid grid-cols-3 gap-8 mb-8">
              <div className="col-span-2">
                <PhraseBoard
                  phrase={currentPhrase}
                  revealedLetters={revealedLetters}
                  title="Текущая фраза №3"
                />
              </div>

              <div>
                <ActivityFeed items={activities} />
              </div>
            </div>
          </div>
        )}

        {/* ── PLAYER TURN ── */}
        {currentView === 'player-turn' && (
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="text-center mb-12 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent blur-3xl" />
              <h2 className="relative text-7xl bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent mb-4 uppercase tracking-wide animate-pulse" style={{ fontWeight: 900 }}>
                Ход Анны Петровой
              </h2>
              <p className="relative text-purple-300 text-2xl uppercase tracking-widest" style={{ fontWeight: 600 }}>Время крутить барабан!</p>
            </div>

            <div className="flex justify-center mb-12">
              <GameWheel spinning={spinning} result={wheelResult} />
            </div>

            {!spinning && !wheelResult && (
              <div className="text-center relative">
                <div className="absolute inset-0 flex justify-center">
                  <div className="w-96 h-32 bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-purple-500/30 blur-3xl" />
                </div>
                <button
                  onClick={handleSpin}
                  className="relative px-16 py-8 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white text-3xl rounded-2xl border-4 border-purple-400/60 overflow-hidden group hover:scale-110 transition-all duration-300"
                  style={{ fontWeight: 800, boxShadow: '0 0 60px rgba(168,85,247,0.8), 0 0 30px rgba(236,72,153,0.6), inset 0 2px 20px rgba(255,255,255,0.2)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
                  <span className="relative flex items-center gap-3">
                    <span className="text-4xl">🎰</span>
                    Крутить барабан
                  </span>
                </button>
              </div>
            )}

            {spinning && (
              <div className="text-center">
                <p className="text-purple-300 text-2xl uppercase tracking-widest animate-pulse" style={{ fontWeight: 700 }}>Крутится...</p>
              </div>
            )}

            {wheelResult && (
              <div className="max-w-2xl mx-auto">
                <div className="relative mb-10">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500/40 via-yellow-500/40 to-amber-500/40 rounded-3xl blur-2xl animate-pulse" />
                  <div className="relative bg-gradient-to-br from-slate-950 via-amber-950 to-slate-950 rounded-3xl p-10 border-4 border-amber-400/60 text-center overflow-hidden"
                    style={{ boxShadow: '0 0 80px rgba(251,191,36,0.8), 0 0 40px rgba(251,191,36,0.6), inset 0 4px 30px rgba(251,191,36,0.15)' }}>
                    <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
                    <p className="relative text-amber-200 text-lg mb-3 uppercase tracking-widest" style={{ fontWeight: 600 }}>Результат:</p>
                    <div className="relative text-8xl bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent mb-4" style={{ fontWeight: 900 }}>
                      {wheelResult}
                    </div>
                  </div>
                </div>

                {wheelResult !== 'Пусто' && (
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-purple-500/20 rounded-3xl blur-xl" />
                    <div className="relative bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-3xl p-10 border-3 border-purple-400/50 overflow-hidden"
                      style={{ boxShadow: '0 0 40px rgba(168,85,247,0.5), inset 0 2px 20px rgba(168,85,247,0.1)' }}>
                      <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent" />
                      <h3 className="relative text-2xl bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent mb-8 text-center uppercase tracking-widest" style={{ fontWeight: 800 }}>
                        Назовите букву
                      </h3>

                      <div className="relative flex gap-6 items-center justify-center">
                        <div className="relative">
                          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/40 to-pink-400/40 rounded-2xl blur-xl" />
                          <input
                            type="text"
                            maxLength={1}
                            value={selectedLetter}
                            onChange={(e) => setSelectedLetter(e.target.value.toUpperCase())}
                            className="relative w-28 h-28 text-6xl text-center bg-gradient-to-br from-slate-800 to-slate-900 border-4 border-purple-400/60 rounded-2xl text-white uppercase focus:ring-4 focus:ring-amber-400 focus:border-amber-400 shadow-[inset_0_4px_20px_rgba(0,0,0,0.6)] transition-all duration-300"
                            style={{ fontWeight: 900 }}
                            placeholder="?"
                          />
                        </div>
                        <button
                          onClick={handleGuessLetter}
                          disabled={!selectedLetter}
                          className="px-10 py-6 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white text-2xl rounded-xl border-3 border-purple-400/60 hover:scale-105 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed disabled:scale-100 shadow-[0_0_40px_rgba(168,85,247,0.6),inset_0_2px_10px_rgba(255,255,255,0.2)]"
                          style={{ fontWeight: 800 }}
                        >
                          Ответить
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── LEADERBOARD ── */}
        {currentView === 'leaderboard' && (
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="text-center mb-16 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent blur-3xl" />
              <div className="relative inline-block">
                <div className="text-8xl mb-6 drop-shadow-[0_0_30px_rgba(251,191,36,0.8)]">🏆</div>
                <h2 className="text-7xl bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent mb-4 uppercase tracking-wide" style={{ fontWeight: 900 }}>
                  Таблица лидеров
                </h2>
                <div className="w-48 h-1 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full shadow-[0_0_20px_rgba(251,191,36,0.6)]" />
              </div>
              <p className="relative text-purple-300 text-2xl mt-6 uppercase tracking-widest" style={{ fontWeight: 600 }}>Весенний сезон 2026</p>
            </div>

            <div className="mb-12">
              <div className="grid grid-cols-3 gap-8">
                {/* Second place */}
                <div className="pt-12">
                  <PlayerCard key={players[1].id} {...players[1]} isTopPlayer={false} />
                </div>
                {/* First place — elevated */}
                <div className="relative">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 rounded-full border-3 border-amber-200 shadow-[0_0_40px_rgba(251,191,36,0.8)] z-10">
                    <span className="text-slate-900 uppercase tracking-wider" style={{ fontWeight: 900 }}>Чемпион</span>
                  </div>
                  <PlayerCard key={players[0].id} {...players[0]} isTopPlayer={true} />
                </div>
                {/* Third place */}
                <div className="pt-12">
                  <PlayerCard key={players[2].id} {...players[2]} isTopPlayer={false} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {players.slice(3).map((player) => (
                <PlayerCard key={player.id} {...player} />
              ))}
            </div>
          </div>
        )}

        {/* ── PRIZES ── */}
        {currentView === 'prizes' && (
          <PrizesScreen playerPoints={450} />
        )}

        {/* ── MANAGER ── */}
        {currentView === 'manager' && (
          <div className="max-w-6xl mx-auto px-6 py-12">
            <h2 className="text-4xl bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent mb-8 uppercase tracking-wide" style={{ fontWeight: 800 }}>
              Панель управления
            </h2>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 rounded-2xl p-7 border-2 border-purple-400/30 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                <h3 className="text-xl text-purple-200 mb-5 uppercase tracking-wide" style={{ fontWeight: 700 }}>Регистрация продажи</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-300 mb-2 uppercase tracking-wide" style={{ fontWeight: 600 }}>Игрок</label>
                    <select className="w-full px-4 py-3 bg-indigo-950/60 border-2 border-purple-400/30 rounded-xl text-white focus:ring-2 focus:ring-purple-400">
                      <option>Анна Петрова</option>
                      <option>Мария Смирнова</option>
                      <option>Елена Иванова</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-300 mb-2 uppercase tracking-wide" style={{ fontWeight: 600 }}>Сумма продажи</label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 bg-indigo-950/60 border-2 border-purple-400/30 rounded-xl text-white focus:ring-2 focus:ring-purple-400"
                      placeholder="5000"
                    />
                  </div>
                  <button className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:scale-105 transition-all duration-300" style={{ fontWeight: 700 }}>
                    ✅ Зарегистрировать продажу
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 rounded-2xl p-7 border-2 border-purple-400/30 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                <h3 className="text-xl text-purple-200 mb-5 uppercase tracking-wide" style={{ fontWeight: 700 }}>Управление фразами</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-300 mb-2 uppercase tracking-wide" style={{ fontWeight: 600 }}>Текущая фраза</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-indigo-950/60 border-2 border-purple-400/30 rounded-xl text-white focus:ring-2 focus:ring-purple-400"
                      defaultValue="БАЛЕТ ЭТО ИСКУССТВО"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-300 mb-2 uppercase tracking-wide" style={{ fontWeight: 600 }}>Следующая фраза</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-indigo-950/60 border-2 border-purple-400/30 rounded-xl text-white focus:ring-2 focus:ring-purple-400"
                      placeholder="НОВАЯ ФРАЗА"
                    />
                  </div>
                  <button className="w-full px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-105 transition-all duration-300" style={{ fontWeight: 700 }}>
                    💾 Сохранить фразу
                  </button>
                </div>
              </div>
            </div>

            {/* Player spins manager */}
            <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 rounded-2xl p-7 border-2 border-purple-400/30 shadow-[0_0_20px_rgba(168,85,247,0.2)] mb-6">
              <h3 className="text-xl text-purple-200 mb-5 uppercase tracking-wide" style={{ fontWeight: 700 }}>Прокрутки игроков</h3>
              <div className="grid grid-cols-4 gap-4">
                {['Анна П.', 'Мария С.', 'Елена И.', 'Ольга К.'].map((name, i) => (
                  <div key={i} className="bg-gradient-to-br from-slate-900 to-purple-950/50 rounded-xl p-4 border border-purple-400/20">
                    <p className="text-white text-sm mb-3" style={{ fontWeight: 700 }}>{name}</p>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl">🎡</span>
                      <span className="text-2xl text-purple-200" style={{ fontWeight: 900 }}>{[2, 1, 0, 3][i]}</span>
                      <span className="text-xs text-purple-400">прокр.</span>
                    </div>
                    <button className="w-full py-2 bg-gradient-to-r from-teal-600/60 to-cyan-600/60 text-teal-200 rounded-lg border border-teal-400/30 text-xs hover:scale-105 transition-all" style={{ fontWeight: 700 }}>
                      + Добавить
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 rounded-2xl p-7 border-2 border-purple-400/30 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
              <h3 className="text-xl text-purple-200 mb-5 uppercase tracking-wide" style={{ fontWeight: 700 }}>Управление сезоном</h3>
              <div className="grid grid-cols-3 gap-4">
                <button className="px-6 py-4 bg-gradient-to-r from-amber-600 to-yellow-600 text-white rounded-xl shadow-[0_0_20px_rgba(251,191,36,0.4)] hover:scale-105 transition-all duration-300" style={{ fontWeight: 700 }}>
                  🎊 Начать новый сезон
                </button>
                <button className="px-6 py-4 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-xl shadow-[0_0_20px_rgba(236,72,153,0.4)] hover:scale-105 transition-all duration-300" style={{ fontWeight: 700 }}>
                  🎯 Запустить суперигру
                </button>
                <button className="px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:scale-105 transition-all duration-300" style={{ fontWeight: 700 }}>
                  📊 Сбросить статистику
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── SUPERGAME ── */}
        {currentView === 'supergame' && (
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="relative mb-16">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/40 via-purple-500/40 to-cyan-500/40 blur-[100px] animate-pulse" />
              <div className="relative text-center">
                <div className="text-9xl mb-6 drop-shadow-[0_0_40px_rgba(251,191,36,1)] animate-pulse">🔥</div>
                <h2 className="text-8xl bg-gradient-to-r from-pink-200 via-purple-100 to-cyan-200 bg-clip-text text-transparent mb-6 uppercase tracking-wider animate-pulse" style={{ fontWeight: 900 }}>
                  СУПЕРИГРА
                </h2>
                <div className="w-64 h-2 mx-auto bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 rounded-full shadow-[0_0_30px_rgba(168,85,247,0.8)] mb-6" />
                <p className="text-purple-200 text-3xl uppercase tracking-widest" style={{ fontWeight: 700 }}>Финальное испытание сезона</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <StatCard title="До финала" value="3 дня" icon="⏰" color="pink" subtitle="осталось времени" />
              <StatCard title="Лидер сезона" value="Анна" icon="👑" color="gold" subtitle="450 личных очков" />
              <StatCard title="Всего продаж" value="42" icon="💰" color="cyan" subtitle="в этом сезоне" />
            </div>

            <div className="bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-cyan-500/20 rounded-2xl p-8 border-2 border-pink-400/50 shadow-[0_0_60px_rgba(236,72,153,0.4)] mb-8">
              <h3 className="text-2xl text-pink-200 mb-6 text-center uppercase tracking-wide" style={{ fontWeight: 700 }}>Финальная фраза суперигры</h3>
              <PhraseBoard
                phrase="ТАНЦУЙ КАК БУДТО НИКТО НЕ СМОТРИТ"
                revealedLetters={new Set(['Т', 'А', 'Н'])}
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 rounded-2xl p-6 border-2 border-purple-400/30">
                <h3 className="text-xl text-purple-200 mb-4 uppercase tracking-wide" style={{ fontWeight: 700 }}>Условия суперигры</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">✅</span>
                    <span>Разгадать все 5 фраз сезона</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">✅</span>
                    <span>Набрать наибольшее число личных очков</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">⏳</span>
                    <span>Финал 14 мая 2026</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-amber-500/20 to-yellow-600/20 rounded-2xl p-6 border-2 border-amber-400/50 shadow-[0_0_40px_rgba(251,191,36,0.3)]">
                <h3 className="text-xl text-amber-200 mb-4 uppercase tracking-wide" style={{ fontWeight: 700 }}>Личные награды</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🥇</span>
                    <div>
                      <p className="text-amber-200" style={{ fontWeight: 700 }}>1-е место</p>
                      <p className="text-amber-400/80 text-sm">Сертификат 2 000 ₽ + выходной</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🥈</span>
                    <div>
                      <p className="text-gray-200" style={{ fontWeight: 700 }}>2-е место</p>
                      <p className="text-gray-400 text-sm">Сертификат 1 000 ₽</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🥉</span>
                    <div>
                      <p className="text-orange-300" style={{ fontWeight: 700 }}>3-е место</p>
                      <p className="text-orange-400/70 text-sm">Сертификат 500 ₽</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Demo quick-switch button */}
        <button
          onClick={() => setCurrentView(currentView === 'player-turn' ? 'dashboard' : 'player-turn')}
          className="fixed bottom-8 right-8 px-8 py-5 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 text-white rounded-2xl border-3 border-pink-400/60 hover:scale-110 transition-all duration-300 z-50 overflow-hidden group"
          style={{ fontWeight: 800, boxShadow: '0 0 40px rgba(236,72,153,0.8), 0 0 20px rgba(168,85,247,0.6), inset 0 2px 10px rgba(255,255,255,0.2)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
          <span className="relative text-lg">
            {currentView === 'player-turn' ? '← Назад' : '🎰 Демо: Ход игрока'}
          </span>
        </button>
      </div>
    </div>
  );
}
