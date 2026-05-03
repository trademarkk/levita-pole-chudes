"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ActivityFeed } from "./components/ActivityFeed";
import { GameWheel } from "./components/GameWheel";
import { Navigation } from "./components/Navigation";
import { PhraseBoard } from "./components/PhraseBoard";
import { PlayerCard } from "./components/PlayerCard";
import { StatCard } from "./components/StatCard";
import type { Snapshot } from "./types";

type LoginMode = "create" | "manager" | "player";

type SpinResult = {
  spinId: string;
  sector: string;
  kind: "POINTS" | "MULTIPLIER" | "OPEN_LETTER" | "EMPTY";
  points?: number | null;
  score?: number;
  baseBonus?: number;
  sectorPoints?: number;
  multiplier?: number;
  position?: number;
  openedLetter?: string | null;
  completed?: boolean;
};

type Feedback = {
  kind: "letter-correct" | "letter-wrong" | "letter-repeat" | "phrase-wrong";
  title: string;
  detail: string;
};

type Forms = {
  title: string;
  password: string;
  code: string;
  playerName: string;
  newPlayerName: string;
  playerId: string;
  saleAmount: string;
  pointsDecrease: string;
  activePhrase: string;
  activeAnswer: string;
  futurePhrase: string;
  futureAnswer: string;
  seasonTitle: string;
  superPhrase: string;
  superAnswer: string;
  rewardLabel: string;
  rewardDescription: string;
  rewardPoints: string;
  rewardRub: string;
  rewardLimitRub: string;
  phraseAnswer: string;
  selectedLetter: string;
};

const inputClass = "w-full min-w-0 rounded-xl border-2 border-purple-400/30 bg-indigo-950/60 px-4 py-3 text-white placeholder:text-purple-300/40 focus:outline-none focus:ring-2 focus:ring-purple-400";
const panelClass = "rounded-2xl border-2 border-purple-400/30 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 p-5 shadow-[0_0_20px_rgba(168,85,247,0.2)] sm:p-7";

export function GameClient({ initialSnapshot }: { initialSnapshot: Snapshot | null }) {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(initialSnapshot);
  const [currentView, setCurrentView] = useState("dashboard");
  const [mode, setMode] = useState<LoginMode>("create");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [spinning, setSpinning] = useState(false);
  const [wheelResult, setWheelResult] = useState<SpinResult | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);
  const [now, setNow] = useState<number | null>(null);
  const [forms, setForms] = useState<Forms>({
    title: "Поле Чудес · отдел продаж",
    password: "",
    code: "",
    playerName: "",
    newPlayerName: "",
    playerId: initialSnapshot?.players[0]?.id ?? "",
    saleAmount: "5000",
    pointsDecrease: "20",
    activePhrase: "Как называется сценическое искусство, где история рассказывается танцем?",
    activeAnswer: "БАЛЕТ ЭТО ИСКУССТВО",
    futurePhrase: "Что сильнее всего помогает клиенту поверить в продукт?",
    futureAnswer: "КЛИЕНТ ВЕРИТ ТОМУ КТО ВЕРИТ В ПРОДУКТ",
    seasonTitle: "Новый сезон",
    superPhrase: "Финальная установка сезона",
    superAnswer: "ТАНЦУЙ КАК БУДТО НИКТО НЕ СМОТРИТ",
    rewardLabel: "500 ₽ на Wildberries",
    rewardDescription: "Сертификат маркетплейса",
    rewardPoints: "150",
    rewardRub: "500",
    rewardLimitRub: String(initialSnapshot?.room.rewardLimitRub ?? 2000),
    phraseAnswer: "",
    selectedLetter: "",
  });

  const isManager = snapshot?.session.role === "MANAGER";
  const revealedLetters = useMemo(() => new Set(snapshot?.phrase?.revealedLetters ?? []), [snapshot?.phrase?.revealedLetters]);
  const activePlayer = snapshot?.players.find((player) => player.id === snapshot.session.membershipId);
  const playerPoints = activePlayer?.points ?? snapshot?.session.points ?? 0;
  const availableSpins = activePlayer?.availableSpins ?? snapshot?.session.availableSpins ?? 0;
  const rewardRubUsed = activePlayer?.totalRewardRub ?? snapshot?.session.totalRewardRub ?? 0;
  const rewardLimit = Math.floor((snapshot?.room.rewardLimitRub ?? 2000) * (activePlayer?.rewardMultiplier ?? 1));
  const phraseTimer = formatCountdown(snapshot?.phraseDeadline, now);
  const supergameTimer = formatCountdown(snapshot?.season?.supergameEndsAt, now);

  useEffect(() => {
    const initialTimer = window.setTimeout(() => setNow(Date.now()), 0);
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(timer);
      if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  function setField(name: keyof Forms, value: string) {
    setForms((prev) => ({ ...prev, [name]: value }));
  }

  async function post<T>(url: string, body?: unknown): Promise<T> {
    const response = await fetch(url, {
      method: "POST",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Ошибка запроса");
    return data as T;
  }

  async function handleRoomSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const payload =
        mode === "create"
          ? { title: forms.title, password: forms.password }
          : mode === "manager"
            ? { code: forms.code, password: forms.password }
            : { code: forms.code, playerName: forms.playerName };
      const endpoint = mode === "create" ? "/api/rooms" : mode === "manager" ? "/api/rooms/manager" : "/api/rooms/join";
      const data = await post<{ snapshot: Snapshot }>(endpoint, payload);
      setSnapshot(data.snapshot);
      setForms((prev) => ({ ...prev, playerId: data.snapshot.players[0]?.id ?? "", rewardLimitRub: String(data.snapshot.room.rewardLimitRub) }));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Не удалось войти");
    } finally {
      setBusy(false);
    }
  }

  async function handleLeave() {
    setBusy(true);
    try {
      await post("/api/session/leave");
      setSnapshot(null);
      setCurrentView("dashboard");
      setWheelResult(null);
    } finally {
      setBusy(false);
    }
  }

  async function refresh(nextSnapshot?: Snapshot) {
    if (nextSnapshot) {
      setSnapshot(nextSnapshot);
      return;
    }
    const response = await fetch("/api/snapshot");
    if (response.ok) {
      const data = (await response.json()) as { snapshot: Snapshot };
      setSnapshot(data.snapshot);
    }
  }

  async function handleSpin() {
    setBusy(true);
    setWheelResult(null);
    setMessage("");
    try {
      const data = await post<{ result: SpinResult; snapshot: Snapshot }>("/api/game/spin");
      setWheelResult(data.result);
      setSpinning(true);
      window.setTimeout(() => {
        setSpinning(false);
        refresh(data.snapshot);
        setBusy(false);
        if (data.result.kind === "OPEN_LETTER") {
          if (data.result.completed) {
            celebrate("Загадка открыта полностью. +50 очков, запускаем следующую загадку.");
          } else {
            setMessage(data.result.openedLetter ? `Сектор +1 буква: открыта «${data.result.openedLetter}». Игрок получает еще одну прокрутку.` : "Сектор +1 буква: новых букв для открытия нет, но право на еще одну прокрутку сохранено.");
          }
        }
        if (data.result.kind === "EMPTY") {
          setMessage(`Выпало «Пусто». Начислено ${data.result.score ?? 20} базовых очков за прокрутку.`);
        }
      }, 4300);
    } catch (error) {
      setSpinning(false);
      setBusy(false);
      const errorMessage = error instanceof Error ? error.message : "Прокрутка недоступна";
      setMessage(errorMessage === "SUPERGAME_DECLINED" ? "Вы отказались от суперигры, поэтому прокрутки в текущем сезоне недоступны." : errorMessage);
    }
  }

  async function handlePhraseGuess() {
    if (!wheelResult || !forms.phraseAnswer.trim()) return;
    setBusy(true);
    setMessage("");
    try {
      const data = await post<{ snapshot: Snapshot; result: { correct: boolean; pointsAwarded: number; solved: boolean } }>("/api/game/phrase", {
        spinId: wheelResult.spinId,
        answer: forms.phraseAnswer,
      });
      setSnapshot(data.snapshot);
      setWheelResult(null);
      setField("phraseAnswer", "");
      if (data.result.correct) {
        celebrate(`Верно! Загадка названа целиком, начислено ${data.result.pointsAwarded} очков.`);
      } else {
        triggerFeedback({
          kind: "phrase-wrong",
          title: "Ответ не принят",
          detail: "Зал замирает, прожектор гаснет. Очки за попытку не начислены.",
        });
        setMessage("Не угадал. За эту прокрутку начислено 0 очков.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Ответ не принят");
    } finally {
      setBusy(false);
    }
  }

  async function handleLetterGuess() {
    if (!wheelResult || !forms.selectedLetter.trim()) return;
    setBusy(true);
    setMessage("");
    try {
      const data = await post<{ snapshot: Snapshot; result: { letter: string; matches: number; pointsAwarded: number; completed?: boolean } }>("/api/game/letter", {
        spinId: wheelResult.spinId,
        letter: forms.selectedLetter,
      });
      setSnapshot(data.snapshot);
      setWheelResult(null);
      setField("selectedLetter", "");
      setField("phraseAnswer", "");
      if (data.result.completed) {
        celebrate(`Открыта последняя буква. Загадка собрана полностью, начислено ${data.result.pointsAwarded + 50} очков.`);
      } else if (data.result.matches > 0) {
        triggerFeedback({
          kind: "letter-correct",
          title: `Буква «${data.result.letter}» открыта`,
          detail: `Совпадений: ${data.result.matches}. Начислено ${data.result.pointsAwarded} очков.`,
        });
        setMessage(`Открыта буква «${data.result.letter}»: ${data.result.matches} совпад., начислено ${data.result.pointsAwarded} очков.`);
      } else {
        triggerFeedback({
          kind: "letter-wrong",
          title: `Буквы «${data.result.letter}» нет`,
          detail: "Табло качнулось красным светом. За эту попытку 0 очков.",
        });
        setMessage(`Буквы «${data.result.letter}» нет. За эту прокрутку начислено 0 очков.`);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Буква не принята";
      if (errorMessage === "LETTER_ALREADY_OPEN") {
        triggerFeedback({
          kind: "letter-repeat",
          title: "Буква уже открыта",
          detail: "Эта буква уже светится на табло. Выберите другую букву для текущего хода.",
        });
        setMessage("Эта буква уже открыта. Попробуйте другую букву.");
        setBusy(false);
        return;
      }
      setMessage(errorMessage);
    } finally {
      setBusy(false);
    }
  }

  async function managerAction(body: Record<string, unknown>) {
    setBusy(true);
    setMessage("");
    try {
      const data = await post<{ snapshot: Snapshot }>("/api/manager", body);
      setSnapshot(data.snapshot);
      setMessage("Сохранено");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Действие не выполнено");
    } finally {
      setBusy(false);
    }
  }

  async function claimReward(rewardId: string) {
    setBusy(true);
    setMessage("");
    try {
      const data = await post<{ snapshot: Snapshot }>("/api/rewards/claim", { rewardId });
      setSnapshot(data.snapshot);
      setMessage("Приз добавлен в «Мои призы».");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Приз недоступен");
    } finally {
      setBusy(false);
    }
  }

  async function voteSupergame(vote: "ACCEPTED" | "DECLINED") {
    setBusy(true);
    setMessage("");
    try {
      const data = await post<{ snapshot: Snapshot }>("/api/supergame/vote", { vote });
      setSnapshot(data.snapshot);
      setMessage(vote === "ACCEPTED" ? "Голос принят: участвуете в суперигре." : "Голос принят: призы можно забрать без суперигры.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Голос не принят");
    } finally {
      setBusy(false);
    }
  }

  function celebrate(text: string) {
    setMessage(text);
    setCelebrating(true);
    void import("canvas-confetti").then(({ default: confetti }) => {
      confetti({ particleCount: 180, spread: 80, origin: { y: 0.72 }, colors: ["#fbbf24", "#ec4899", "#a855f7", "#22d3ee"] });
      window.setTimeout(() => confetti({ particleCount: 120, spread: 120, origin: { y: 0.2 } }), 260);
    });
    window.setTimeout(() => setCelebrating(false), 2800);
  }

  function triggerFeedback(nextFeedback: Feedback) {
    if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
    setFeedback(nextFeedback);
    feedbackTimerRef.current = window.setTimeout(() => {
      setFeedback(null);
      feedbackTimerRef.current = null;
    }, 10000);
  }

  function dismissFeedback() {
    if (feedbackTimerRef.current) {
      window.clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
    setFeedback(null);
  }

  if (!snapshot) {
    return (
      <Shell>
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="relative mb-10 text-center sm:mb-12">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent blur-3xl" />
            <div className="relative mb-4 text-5xl drop-shadow-[0_0_30px_rgba(251,191,36,0.8)] sm:mb-5 sm:text-6xl">★</div>
            <h1 className="relative mb-4 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-4xl uppercase tracking-wide text-transparent sm:text-6xl lg:text-7xl" style={{ fontWeight: 900 }}>
              Поле Чудес
            </h1>
            <p className="relative mx-auto max-w-3xl text-base leading-relaxed text-purple-200 sm:text-xl" style={{ fontWeight: 700 }}>
              Каждый звонок, каждая продажа и каждая смелая попытка приближают к победе. Крути барабан, открывай загадку и забирай свои награды.
            </p>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 via-pink-500/20 to-amber-500/20 rounded-3xl blur-3xl" />
              <div className="relative rounded-3xl border-2 border-purple-400/40 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-5 shadow-[0_0_80px_rgba(168,85,247,0.45),inset_0_2px_40px_rgba(168,85,247,0.1)] sm:border-4 sm:p-8 lg:p-10">
                <div className="mb-6 grid grid-cols-1 gap-2 sm:mb-8 sm:grid-cols-3 sm:gap-3">
                  <button onClick={() => setMode("create")} className={tabClass(mode === "create")}>Создать</button>
                  <button onClick={() => setMode("manager")} className={tabClass(mode === "manager")}>Руководитель</button>
                  <button onClick={() => setMode("player")} className={tabClass(mode === "player")}>Игрок</button>
                </div>

                <form onSubmit={handleRoomSubmit} className="space-y-4">
                  {mode === "create" ? (
                    <>
                      <Field label="Название комнаты" value={forms.title} onChange={(value) => setField("title", value)} />
                      <Field label="Пароль комнаты" value={forms.password} onChange={(value) => setField("password", value)} type="password" />
                    </>
                  ) : mode === "manager" ? (
                    <>
                      <Field label="Номер комнаты" value={forms.code} onChange={(value) => setField("code", value)} />
                      <Field label="Пароль комнаты" value={forms.password} onChange={(value) => setField("password", value)} type="password" />
                    </>
                  ) : (
                    <>
                      <Field label="Номер комнаты" value={forms.code} onChange={(value) => setField("code", value)} />
                      <Field label="Ваше имя" value={forms.playerName} onChange={(value) => setField("playerName", value)} />
                    </>
                  )}
                  {message && <p className="text-amber-300 text-sm">{message}</p>}
                  <button disabled={busy} className="w-full rounded-xl border-2 border-purple-400/60 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 px-6 py-4 text-white shadow-[0_0_40px_rgba(168,85,247,0.55)] transition-all hover:scale-105 disabled:opacity-50 sm:px-8 sm:py-5" style={{ fontWeight: 800 }}>
                    <ButtonContent loading={busy}>{mode === "create" ? "Создать игровую комнату" : "Войти в комнату"}</ButtonContent>
                  </button>
                </form>
              </div>
            </div>

            <div className="space-y-6">
              <LoginInfoCard
                title="Вход руководителя"
                accent="№ комнаты + пароль"
                icon="⚙"
                color="cyan"
                text="Руководитель создаёт комнату, добавляет игроков, продажи, загадки, призы и запускает суперигру."
              />
              <LoginInfoCard
                title="Вход игрока"
                accent="№ комнаты + имя"
                icon="★"
                color="purple"
                text="Игроку не нужен пароль: достаточно номера комнаты и своего имени, чтобы вернуться в игру."
              />
              <LoginInfoCard
                title="Совет перед стартом"
                accent="Рискуй вовремя"
                icon="₽"
                color="gold"
                text="Можно открыть букву безопасно или назвать ответ целиком и забрать двойные очки за ход."
              />
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <Navigation
        currentView={currentView}
        onViewChange={setCurrentView}
        isManager={isManager}
        roomCode={snapshot.room.code}
        seasonTitle={snapshot.season?.title}
        playerName={snapshot.session.name}
        onLeave={handleLeave}
        busy={busy}
        supergameActive={snapshot.season?.supergameActive}
      />

      {celebrating && (
        <div className="pointer-events-none fixed inset-x-0 top-24 z-50 flex justify-center px-4 sm:top-28">
          <div className="rounded-2xl border-2 border-amber-300/70 bg-gradient-to-r from-purple-900 via-pink-900 to-amber-800 px-5 py-4 text-xl text-amber-100 shadow-[0_0_70px_rgba(251,191,36,0.65)] sm:px-8 sm:py-5 sm:text-2xl" style={{ fontWeight: 900 }}>
            Поздравляем!
          </div>
        </div>
      )}

      {feedback && <FeedbackOverlay feedback={feedback} onClose={dismissFeedback} />}

      {message && (
        <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-6">
          <div className="rounded-xl border border-amber-400/40 bg-amber-500/10 px-5 py-3 text-amber-200 shadow-[0_0_25px_rgba(251,191,36,0.25)]">{message}</div>
        </div>
      )}

      {snapshot.season?.supergameVoting && <SupergameVotePanel snapshot={snapshot} busy={busy} onVote={voteSupergame} />}

      {currentView === "dashboard" && (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
          <div className="mb-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mb-12 lg:grid-cols-3">
            <StatCard title={isManager ? "Игроков в комнате" : "Мои очки"} value={isManager ? snapshot.players.length : playerPoints} icon="★" color="gold" subtitle={isManager ? "личный рейтинг" : "личный счет"} />
            <StatCard title="Доступных прокруток" value={isManager ? snapshot.players.reduce((sum, player) => sum + player.availableSpins, 0) : availableSpins} icon="◉" color="cyan" subtitle={isManager ? "у игроков комнаты" : "можно использовать"} />
            <StatCard title={snapshot.season?.supergameActive ? "Суперигра" : "Таймер загадки"} value={snapshot.season?.supergameActive ? supergameTimer.label : phraseTimer.label} icon="⏱" color="pink" subtitle={snapshot.season?.supergameActive ? "72 часа на финал" : "168 часов на загадку"} />
          </div>

          <div className="mb-8 grid gap-6 lg:grid-cols-3 lg:gap-8">
            <div className="lg:col-span-2">
                <div className="mb-5 rounded-3xl border-2 border-amber-300/35 bg-gradient-to-br from-amber-500/15 via-purple-900/35 to-pink-500/15 p-4 shadow-[0_0_40px_rgba(251,191,36,0.18)] sm:p-6">
                <p className="text-amber-200 text-sm uppercase tracking-widest mb-2" style={{ fontWeight: 900 }}>
                  {snapshot.season?.supergameActive ? "Текст суперзагадки" : "Текст загадки"}
                </p>
                <p className="text-lg leading-snug text-white sm:text-2xl" style={{ fontWeight: 800 }}>
                  {snapshot.phrase?.question || "Руководитель еще не задал текст загадки"}
                </p>
              </div>
              <PhraseBoard phrase={snapshot.phrase?.text || "ОТВЕТ НЕ ЗАДАН"} revealedLetters={revealedLetters} title={snapshot.season?.supergameActive ? "Ответ суперигры" : "Зашифрованный ответ"} />
              <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-purple-400/30 bg-purple-950/35 px-4 py-4 text-purple-100 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
                <span className="uppercase tracking-widest text-sm text-purple-300" style={{ fontWeight: 800 }}>Осталось времени</span>
                <span className={`text-xl sm:text-2xl ${phraseTimer.expired ? "text-rose-300" : "text-amber-200"}`} style={{ fontWeight: 900 }}>
                  {snapshot.season?.supergameActive ? supergameTimer.label : phraseTimer.label}
                </span>
              </div>
            </div>
            <ActivityFeed items={snapshot.events} />
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,640px)_1fr] lg:gap-8">
            <div className={panelClass}>
              <h2 className="text-2xl text-purple-200 mb-4 uppercase tracking-widest" style={{ fontWeight: 800 }}>Ход игрока</h2>
              <GameWheel spinning={spinning} result={wheelResult?.sector} />
              <div className="text-center">
                {!spinning && !wheelResult && (
                  <button disabled={busy || availableSpins < 1 || Boolean(isManager)} onClick={handleSpin} className="rounded-2xl border-2 border-purple-400/60 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 px-6 py-4 text-base text-white transition-all hover:scale-105 disabled:opacity-40 sm:border-4 sm:px-10 sm:py-5 sm:text-xl" style={{ fontWeight: 800, boxShadow: "0 0 45px rgba(168,85,247,0.7)" }}>
                    <ButtonContent loading={busy}>Крутить барабан</ButtonContent>
                  </button>
                )}
                {isManager && <p className="text-purple-300 text-sm">Руководитель управляет игрой, прокрутки выполняют игроки.</p>}
                {spinning && <p className="text-purple-300 text-xl uppercase tracking-widest animate-pulse" style={{ fontWeight: 700 }}>Крутится...</p>}
                {wheelResult && !spinning && (
                  <div className="space-y-5">
                    <div>
                      <p className="text-purple-300 uppercase tracking-widest text-sm mb-1" style={{ fontWeight: 800 }}>На барабане</p>
                      <div className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-4xl text-transparent sm:text-5xl" style={{ fontWeight: 900 }}>{wheelResult.sector}</div>
                      {(wheelResult.kind === "POINTS" || wheelResult.kind === "MULTIPLIER" || wheelResult.kind === "EMPTY") && (
                        <div className="mt-4">
                          <div className="bg-gradient-to-r from-yellow-200 via-amber-100 to-yellow-300 bg-clip-text text-5xl text-transparent sm:text-6xl" style={{ fontWeight: 900 }}>
                            {wheelResult.score ?? 0}
                          </div>
                          <p className="text-purple-200 text-sm mt-2">
                            {scoreBreakdown(wheelResult)}
                          </p>
                        </div>
                      )}
                      {wheelResult.kind === "OPEN_LETTER" && (
                        <div className="mt-4 rounded-2xl border border-cyan-300/30 bg-cyan-500/10 px-5 py-4 text-cyan-100">
                          <p style={{ fontWeight: 800 }}>
                            {wheelResult.openedLetter ? `Открыта буква «${wheelResult.openedLetter}».` : "Новых букв для открытия нет."}
                          </p>
                          <p className="text-sm mt-1 text-cyan-100/80">Сектор дает еще одну попытку: можно прокрутить барабан еще раз.</p>
                        </div>
                      )}
                    </div>
                    {wheelResult.kind === "POINTS" || wheelResult.kind === "MULTIPLIER" ? (
                      <div className="mx-auto max-w-md space-y-5">
                        <p className="text-purple-200">
                          Можно открыть букву или рискнуть и отгадать загадку целиком. Полный верный ответ загадки принесет <b>{guessAward(wheelResult)} очков</b>, ошибка принесет 0.
                        </p>
                        {wheelResult.kind === "MULTIPLIER" && (
                          <p className="rounded-xl border border-cyan-300/25 bg-cyan-500/10 px-4 py-3 text-cyan-100 text-sm">
                            x2 удваивает базовые 20 баллов за прокрутку: 20 × 2 = {wheelResult.score ?? 40}. Полная загадка сверху удваивает этот итог.
                          </p>
                        )}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[96px_1fr]">
                          <input value={forms.selectedLetter} maxLength={1} onChange={(event) => setField("selectedLetter", event.target.value.toUpperCase())} className="h-14 rounded-xl border-2 border-purple-400/40 bg-slate-950/70 text-center text-3xl text-white uppercase outline-none focus:ring-2 focus:ring-purple-400" />
                          <button disabled={busy || !forms.selectedLetter.trim()} onClick={handleLetterGuess} className="rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4 text-white disabled:opacity-40" style={{ fontWeight: 800 }}>
                            <ButtonContent loading={busy}>Открыть букву</ButtonContent>
                          </button>
                        </div>
                        <div className="h-px bg-gradient-to-r from-transparent via-purple-300/30 to-transparent" />
                        <input value={forms.phraseAnswer} onChange={(event) => setField("phraseAnswer", event.target.value)} className={inputClass} placeholder="Ответ целиком" />
                        <button disabled={busy || !forms.phraseAnswer.trim()} onClick={handlePhraseGuess} className="w-full px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl disabled:opacity-40" style={{ fontWeight: 800 }}>
                          <ButtonContent loading={busy}>Отгадать загадку</ButtonContent>
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => setWheelResult(null)} className="px-8 py-4 bg-slate-800 text-slate-200 rounded-xl border border-slate-500/40">Продолжить</button>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className={panelClass}>
              <h2 className="text-2xl text-purple-200 mb-5 uppercase tracking-widest" style={{ fontWeight: 800 }}>Лидеры комнаты</h2>
              <div className="space-y-4">
                {snapshot.players.slice(0, 5).map((player) => (
                  <div key={player.id} className="flex flex-col gap-3 rounded-xl border border-purple-400/30 bg-slate-950/50 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-white" style={{ fontWeight: 800 }}>#{player.rank} {player.name}</p>
                      <p className="text-purple-300 text-sm">{player.sales} продаж · {player.salesAmount.toLocaleString("ru-RU")} ₽ · открыто букв: {player.openedLetters}</p>
                    </div>
                    <div className="text-2xl text-amber-200 sm:text-3xl" style={{ fontWeight: 900 }}>{player.points}</div>
                  </div>
                ))}
                {snapshot.players.length === 0 && <p className="text-purple-300/70">Игроки появятся после входа или добавления руководителем.</p>}
              </div>
            </div>
          </div>
        </div>
      )}

      {currentView === "leaderboard" && <Leaderboard snapshot={snapshot} />}
      {currentView === "prizes" && (
        <Rewards
          snapshot={snapshot}
          playerPoints={playerPoints}
          rewardRubUsed={rewardRubUsed}
          rewardLimit={rewardLimit}
          onClaim={claimReward}
          onDelete={(rewardId) => managerAction({ action: "deleteReward", rewardId })}
          busy={busy}
          isManager={Boolean(isManager)}
        />
      )}
      {currentView === "selectedRewards" && isManager && (
        <SelectedRewards snapshot={snapshot} busy={busy} onIssue={(claimId) => managerAction({ action: "issueRewardClaim", claimId })} />
      )}
      {currentView === "manager" && isManager && (
        <ManagerPanel snapshot={snapshot} forms={forms} setField={setField} busy={busy} onAction={managerAction} />
      )}
      {currentView === "supergame" && <Supergame snapshot={snapshot} revealedLetters={revealedLetters} timer={supergameTimer.label} />}
    </Shell>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-pink-900/20 via-transparent to-transparent" />
      <div className="fixed top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder }: { label: string; value: string; onChange: (value: string) => void; type?: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="block text-sm text-gray-300 mb-2 uppercase tracking-wide" style={{ fontWeight: 600 }}>{label}</span>
      <input type={type} value={value} onChange={(event) => onChange(event.target.value)} className={inputClass} placeholder={placeholder} />
    </label>
  );
}

function ButtonContent({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <span className="inline-flex items-center justify-center gap-2">
      {loading && (
        <span
          className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin"
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  );
}

function LoginInfoCard({ title, accent, text, icon, color }: { title: string; accent: string; text: string; icon: string; color: "gold" | "purple" | "cyan" }) {
  const styles = {
    gold: {
      shell: "from-slate-950 via-amber-950 to-slate-950 border-amber-400/60 shadow-[0_0_45px_rgba(251,191,36,0.35)]",
      glow: "from-amber-500/25 via-yellow-500/10 to-transparent",
      text: "from-amber-200 via-yellow-100 to-amber-200",
      badge: "from-amber-400 to-yellow-500",
    },
    purple: {
      shell: "from-slate-950 via-purple-950 to-slate-950 border-purple-400/60 shadow-[0_0_45px_rgba(168,85,247,0.35)]",
      glow: "from-purple-500/25 via-pink-500/10 to-transparent",
      text: "from-purple-200 via-violet-100 to-purple-200",
      badge: "from-purple-500 to-pink-600",
    },
    cyan: {
      shell: "from-slate-950 via-cyan-950 to-slate-950 border-cyan-400/60 shadow-[0_0_45px_rgba(34,211,238,0.35)]",
      glow: "from-cyan-500/25 via-blue-500/10 to-transparent",
      text: "from-cyan-200 via-sky-100 to-cyan-200",
      badge: "from-cyan-400 to-blue-500",
    },
  }[color];

  return (
    <div className="relative overflow-hidden rounded-3xl">
      <div className={`absolute inset-0 bg-gradient-to-br ${styles.glow} blur-2xl`} />
      <div className={`relative rounded-3xl border-2 bg-gradient-to-br ${styles.shell} p-5 sm:p-6`}>
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/7 to-transparent" />
        <div className="relative flex items-start gap-4 sm:gap-5">
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${styles.badge} border-2 border-white/20 text-2xl shadow-[0_0_25px_rgba(255,255,255,0.15)] sm:h-14 sm:w-14 sm:text-3xl`}>
            {icon}
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-gray-300 mb-2" style={{ fontWeight: 800 }}>{title}</p>
            <div className={`mb-3 bg-gradient-to-r ${styles.text} bg-clip-text text-2xl text-transparent sm:text-3xl`} style={{ fontWeight: 900 }}>
              {accent}
            </div>
            <p className="text-sm leading-relaxed text-purple-100/85">{text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function tabClass(active: boolean) {
  return `py-4 rounded-xl border-2 transition-all ${active ? "bg-gradient-to-r from-purple-600 to-pink-600 border-purple-300 text-white shadow-[0_0_25px_rgba(168,85,247,0.6)]" : "bg-slate-950/50 border-purple-500/30 text-purple-300"}`;
}

function Leaderboard({ snapshot }: { snapshot: Snapshot }) {
  const players = snapshot.players;
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="relative mb-10 text-center sm:mb-16">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent blur-3xl" />
        <div className="relative inline-block">
          <div className="mb-4 text-5xl drop-shadow-[0_0_30px_rgba(251,191,36,0.8)] sm:mb-6 sm:text-7xl">♛</div>
          <h2 className="mb-4 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-4xl uppercase tracking-wide text-transparent sm:text-6xl lg:text-7xl" style={{ fontWeight: 900 }}>Таблица лидеров</h2>
          <div className="w-48 h-1 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full shadow-[0_0_20px_rgba(251,191,36,0.6)]" />
        </div>
        <p className="relative mt-5 text-lg uppercase tracking-widest text-purple-300 sm:mt-6 sm:text-2xl" style={{ fontWeight: 600 }}>{snapshot.season?.title}</p>
      </div>
      {players.length >= 3 && (
        <div className="mb-10 grid gap-8 lg:mb-12 lg:grid-cols-3">
          <div className="lg:pt-12"><PlayerCard {...players[1]} /></div>
          <div className="relative">
            <div className="absolute -top-6 left-1/2 z-10 -translate-x-1/2 rounded-full border-2 border-amber-200 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 px-4 py-2 shadow-[0_0_40px_rgba(251,191,36,0.8)] sm:-top-8 sm:border-3 sm:px-6 sm:py-3">
              <span className="text-slate-900 uppercase tracking-wider" style={{ fontWeight: 900 }}>Чемпион</span>
            </div>
            <PlayerCard {...players[0]} isTopPlayer />
          </div>
          <div className="lg:pt-12"><PlayerCard {...players[2]} /></div>
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {(players.length >= 3 ? players.slice(3) : players).map((player) => <PlayerCard key={player.id} {...player} />)}
      </div>
    </div>
  );
}

function Rewards({
  snapshot,
  playerPoints,
  rewardRubUsed,
  rewardLimit,
  onClaim,
  onDelete,
  busy,
  isManager,
}: {
  snapshot: Snapshot;
  playerPoints: number;
  rewardRubUsed: number;
  rewardLimit: number;
  onClaim: (id: string) => void;
  onDelete: (id: string) => void;
  busy: boolean;
  isManager: boolean;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="relative mb-10 text-center sm:mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/15 to-transparent blur-3xl" />
        <div className="relative mb-4 text-5xl drop-shadow-[0_0_30px_rgba(251,191,36,0.8)] sm:text-7xl">◆</div>
        <h2 className="relative mb-4 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-4xl uppercase tracking-wide text-transparent sm:text-6xl lg:text-7xl" style={{ fontWeight: 900 }}>Призы</h2>
        <p className="relative mt-5 text-base uppercase tracking-widest text-purple-300 sm:text-xl" style={{ fontWeight: 600 }}>
          Награды можно выбирать в любой момент, если хватает очков и личного лимита
        </p>
      </div>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mb-10 lg:grid-cols-3">
        <StatCard title={isManager ? "Режим руководителя" : "Мои очки"} value={isManager ? "Управление" : playerPoints} icon="★" color="purple" subtitle={isManager ? "можно удалять призы комнаты" : "доступно для обмена"} />
        <StatCard title="Личный лимит наград" value={`${rewardRubUsed.toLocaleString("ru-RU")} / ${rewardLimit.toLocaleString("ru-RU")} ₽`} icon="₽" color="gold" subtitle={`базовый лимит: ${snapshot.room.rewardLimitRub.toLocaleString("ru-RU")} ₽`} />
        <StatCard title="Статус обмена" value="Открыт" icon="⏳" color="cyan" subtitle={isManager ? "руководитель управляет каталогом" : "можно забрать приз сейчас"} />
      </div>

      {!isManager && snapshot.claims.length > 0 && (
        <div className={`${panelClass} mb-10`}>
          <h3 className="text-2xl text-purple-200 mb-5 uppercase tracking-widest" style={{ fontWeight: 800 }}>Мои призы</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {snapshot.claims.map((claim) => (
              <div key={claim.id} className={`rounded-2xl border p-4 sm:p-5 ${claim.issuedAt ? "border-emerald-300/35 bg-emerald-500/10" : "border-amber-300/35 bg-amber-500/10"}`}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <p className="text-amber-100 text-lg" style={{ fontWeight: 800 }}>{claim.label}</p>
                  <span className={`rounded-full border px-3 py-1 text-xs uppercase tracking-wide ${claim.issuedAt ? "border-emerald-300/45 bg-emerald-500/15 text-emerald-200" : "border-amber-300/45 bg-amber-500/15 text-amber-200"}`} style={{ fontWeight: 800 }}>
                    {claim.issuedAt ? "выдан" : "ожидает"}
                  </span>
                </div>
                <p className="text-purple-200 text-sm mt-1">{claim.description}</p>
                <p className="text-amber-200 mt-3">{claim.pointsCost} очков · {claim.rubleValue.toLocaleString("ru-RU")} ₽</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {snapshot.rewards.map((reward, index) => {
          const pendingClaim = snapshot.claims.some((claim) => claim.rewardId === reward.id && !claim.issuedAt);
          const issuedCount = snapshot.claims.filter((claim) => claim.rewardId === reward.id && claim.issuedAt).length;
          const enough = playerPoints >= reward.pointsCost;
          const capOk = rewardRubUsed + reward.rubleValue <= rewardLimit;
          const available = reward.available && enough && capOk && !pendingClaim && !isManager;
          return (
            <div key={reward.id} className="relative group">
              <div className={`absolute -inset-1 bg-gradient-to-br ${rewardGradient(index)} rounded-3xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-500`} />
              <div className={`relative rounded-3xl border-3 overflow-hidden transition-all duration-500 bg-gradient-to-br ${rewardGradient(index)} ${available || isManager ? "border-purple-400/50 group-hover:scale-[1.03]" : "border-slate-600/30 opacity-70"}`} style={{ boxShadow: available || isManager ? "0 0 50px rgba(168,85,247,0.35), inset 0 2px 30px rgba(168,85,247,0.06)" : undefined }}>
                <div className="absolute top-0 left-0 right-0 h-1/4 bg-gradient-to-b from-white/10 to-transparent" />
                <div className="relative p-5 sm:p-7">
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-white/20 bg-slate-950/60 text-3xl sm:h-20 sm:w-20 sm:text-4xl">◆</div>
                    <div className="rounded-xl border border-amber-400/40 bg-amber-500/15 px-3 py-2 text-amber-300">
                      <p className="text-xs uppercase tracking-wide mb-0.5" style={{ fontWeight: 600 }}>ценность</p>
                      <p className="text-lg" style={{ fontWeight: 900 }}>{reward.rubleValue.toLocaleString("ru-RU")} ₽</p>
                    </div>
                  </div>
                  <h3 className="text-xl mb-1.5 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent" style={{ fontWeight: 800 }}>{reward.label}</h3>
                  <p className="text-sm text-gray-400 mb-5">{reward.description}</p>
                  {!isManager && (
                    <div className="mb-4 flex flex-wrap gap-2">
                      {issuedCount > 0 && (
                        <span className="rounded-full border border-emerald-300/40 bg-emerald-500/15 px-3 py-1 text-xs uppercase tracking-wide text-emerald-200" style={{ fontWeight: 800 }}>
                          Выдано вам: {issuedCount}
                        </span>
                      )}
                      {pendingClaim && (
                        <span className="rounded-full border border-amber-300/40 bg-amber-500/15 px-3 py-1 text-xs uppercase tracking-wide text-amber-200" style={{ fontWeight: 800 }}>
                          Ожидает выдачи
                        </span>
                      )}
                    </div>
                  )}
                  <div className="flex items-center gap-3 p-4 rounded-xl border mb-5 bg-purple-500/15 border-purple-400/30">
                    <span className="text-xl">★</span>
                    <div>
                      <p className="text-xs uppercase tracking-wide mb-0.5 text-gray-400" style={{ fontWeight: 600 }}>стоимость</p>
                      <p className="text-2xl text-purple-200" style={{ fontWeight: 900 }}>{reward.pointsCost} очков</p>
                    </div>
                  </div>
                  {isManager ? (
                    <button disabled={busy} onClick={() => onDelete(reward.id)} className="w-full py-4 rounded-xl text-white bg-gradient-to-r from-rose-700 to-pink-700 disabled:opacity-40 transition-all hover:scale-105" style={{ fontWeight: 800 }}>
                      <ButtonContent loading={busy}>Удалить приз</ButtonContent>
                    </button>
                  ) : (
                    <button disabled={busy || !available} onClick={() => onClaim(reward.id)} className="w-full py-4 rounded-xl text-white bg-gradient-to-r from-purple-600 to-pink-600 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-all hover:scale-105" style={{ fontWeight: 800 }}>
                      <ButtonContent loading={busy}>{pendingClaim ? "Ожидает выдачи" : !enough ? `Не хватает ${reward.pointsCost - playerPoints}` : !capOk ? "Превышает личный лимит" : issuedCount > 0 ? "Заказать снова" : "Обменять"}</ButtonContent>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function rewardGradient(index: number) {
  return ["from-slate-950 via-blue-950 to-slate-950", "from-slate-950 via-violet-950 to-slate-950", "from-slate-950 via-pink-950 to-slate-950", "from-slate-950 via-amber-950 to-slate-950", "from-slate-950 via-teal-950 to-slate-950", "from-slate-950 via-yellow-950 to-slate-950"][index % 6];
}

function SelectedRewards({ snapshot, busy, onIssue }: { snapshot: Snapshot; busy: boolean; onIssue: (claimId: string) => void }) {
  const pendingCount = snapshot.selectedRewardClaims.filter((claim) => !claim.issuedAt).length;
  const issuedCount = snapshot.selectedRewardClaims.length - pendingCount;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="relative mb-10 text-center sm:mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent blur-3xl" />
        <div className="relative mb-4 text-5xl drop-shadow-[0_0_30px_rgba(34,211,238,0.8)] sm:text-7xl">◆</div>
        <h2 className="relative mb-4 bg-gradient-to-r from-cyan-200 via-purple-100 to-amber-200 bg-clip-text text-4xl uppercase tracking-wide text-transparent sm:text-6xl" style={{ fontWeight: 900 }}>
          Выбранные призы
        </h2>
        <p className="relative mt-5 text-base uppercase tracking-widest text-purple-300 sm:text-xl" style={{ fontWeight: 600 }}>
          Заявки игроков этой комнаты на выдачу наград
        </p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mb-10 lg:grid-cols-3">
        <StatCard title="Ожидают выдачи" value={pendingCount} icon="⏳" color="gold" subtitle="нужно обработать" />
        <StatCard title="Выдано" value={issuedCount} icon="✓" color="cyan" subtitle="закрытые заявки" />
        <StatCard title="Всего выбрано" value={snapshot.selectedRewardClaims.length} icon="★" color="purple" subtitle="по комнате" />
      </div>

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        {snapshot.selectedRewardClaims.map((claim) => (
          <div key={claim.id} className={`relative overflow-hidden rounded-3xl border-2 p-4 sm:p-6 ${claim.issuedAt ? "border-emerald-300/35 bg-emerald-500/10" : "border-amber-300/45 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 shadow-[0_0_40px_rgba(251,191,36,0.2)]"}`}>
            <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/8 to-transparent" />
            <div className="relative flex flex-col gap-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-purple-300 mb-2" style={{ fontWeight: 800 }}>Игрок</p>
                  <h3 className="text-2xl text-white" style={{ fontWeight: 900 }}>{claim.playerName}</h3>
                </div>
                <span className={`rounded-full border px-4 py-2 text-xs uppercase tracking-wide ${claim.issuedAt ? "border-emerald-300/45 bg-emerald-500/15 text-emerald-200" : "border-amber-300/45 bg-amber-500/15 text-amber-200"}`} style={{ fontWeight: 900 }}>
                  {claim.issuedAt ? "выдан" : "ожидает"}
                </span>
              </div>

              <div className="rounded-2xl border border-purple-300/25 bg-slate-950/45 p-5">
                <p className="text-xl bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent" style={{ fontWeight: 900 }}>{claim.label}</p>
                <p className="text-sm text-purple-200 mt-1">{claim.description}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-sm">
                  <span className="rounded-full border border-purple-300/30 bg-purple-500/15 px-3 py-1 text-purple-100">{claim.pointsCost} очков</span>
                  <span className="rounded-full border border-amber-300/30 bg-amber-500/15 px-3 py-1 text-amber-100">{claim.rubleValue.toLocaleString("ru-RU")} ₽</span>
                  <span className="rounded-full border border-cyan-300/30 bg-cyan-500/15 px-3 py-1 text-cyan-100">выбран: {formatDateTime(claim.createdAt)}</span>
                </div>
                {claim.issuedAt && <p className="text-emerald-200 text-sm mt-3">Выдан: {formatDateTime(claim.issuedAt)}</p>}
              </div>

              {!claim.issuedAt && (
                <button disabled={busy} onClick={() => onIssue(claim.id)} className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-4 text-white disabled:opacity-40 hover:scale-[1.02] transition-all" style={{ fontWeight: 900 }}>
                  <ButtonContent loading={busy}>Отметить как выданный</ButtonContent>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {snapshot.selectedRewardClaims.length === 0 && (
        <div className={panelClass}>
          <p className="text-center text-purple-200 text-xl" style={{ fontWeight: 800 }}>Игроки пока не выбрали призы.</p>
        </div>
      )}
    </div>
  );
}

function ManagerPanel({ snapshot, forms, setField, busy, onAction }: { snapshot: Snapshot; forms: Forms; setField: (name: keyof Forms, value: string) => void; busy: boolean; onAction: (body: Record<string, unknown>) => void }) {
  const playerId = forms.playerId || snapshot.players[0]?.id || "";
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <h2 className="mb-6 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-3xl uppercase tracking-wide text-transparent sm:mb-8 sm:text-4xl" style={{ fontWeight: 800 }}>Панель управления</h2>
      <div className="mb-6 grid gap-5 lg:grid-cols-2 lg:gap-6">
        <div className={panelClass}>
          <h3 className="text-xl text-purple-200 mb-5 uppercase tracking-wide" style={{ fontWeight: 700 }}>Игроки и продажи</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_150px]">
              <Field label="Новый игрок" value={forms.newPlayerName} onChange={(value) => setField("newPlayerName", value)} />
              <button disabled={busy || !forms.newPlayerName.trim()} onClick={() => onAction({ action: "createPlayer", playerName: forms.newPlayerName })} className="rounded-xl bg-gradient-to-r from-amber-600 to-yellow-600 px-4 py-4 text-white disabled:opacity-40 sm:mt-8" style={{ fontWeight: 800 }}><ButtonContent loading={busy}>Создать</ButtonContent></button>
            </div>
            <PlayerSelect players={snapshot.players} value={playerId} onChange={(value) => setField("playerId", value)} />
            <Field label="Сумма продажи" value={forms.saleAmount} onChange={(value) => setField("saleAmount", value)} type="number" />
            <button disabled={busy || !playerId} onClick={() => onAction({ action: "sale", playerMembershipId: playerId, amount: Number(forms.saleAmount) })} className="w-full px-6 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.35)] disabled:opacity-40" style={{ fontWeight: 800 }}>
              <ButtonContent loading={busy}>Добавить продажу и +1 прокрутку</ButtonContent>
            </button>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_170px]">
              <Field label="Снять очки" value={forms.pointsDecrease} onChange={(value) => setField("pointsDecrease", value)} type="number" />
              <button disabled={busy || !playerId} onClick={() => onAction({ action: "decreasePoints", playerMembershipId: playerId, points: Number(forms.pointsDecrease) })} className="rounded-xl bg-gradient-to-r from-rose-700 to-pink-700 px-4 py-4 text-white disabled:opacity-40 sm:mt-8" style={{ fontWeight: 800 }}>
                <ButtonContent loading={busy}>Уменьшить</ButtonContent>
              </button>
            </div>
          </div>
        </div>
        <div className={panelClass}>
          <h3 className="text-xl text-purple-200 mb-5 uppercase tracking-wide" style={{ fontWeight: 700 }}>Загадки</h3>
          <div className="space-y-4">
            <Field label="Текст загадки" value={forms.activePhrase} onChange={(value) => setField("activePhrase", value)} />
            <Field label="Ответ на загадку" value={forms.activeAnswer} onChange={(value) => setField("activeAnswer", value)} />
            <button disabled={busy} onClick={() => onAction({ action: "activePhrase", question: forms.activePhrase, answer: forms.activeAnswer })} className="w-full px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl" style={{ fontWeight: 700 }}><ButtonContent loading={busy}>Сохранить загадку</ButtonContent></button>
            <Field label="Будущий текст загадки" value={forms.futurePhrase} onChange={(value) => setField("futurePhrase", value)} />
            <Field label="Будущий ответ" value={forms.futureAnswer} onChange={(value) => setField("futureAnswer", value)} />
            <button disabled={busy} onClick={() => onAction({ action: "futurePhrase", question: forms.futurePhrase, answer: forms.futureAnswer })} className="w-full px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl" style={{ fontWeight: 700 }}><ButtonContent loading={busy}>Добавить в очередь</ButtonContent></button>
          </div>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        <div className={panelClass}>
          <h3 className="text-xl text-purple-200 mb-5 uppercase tracking-wide" style={{ fontWeight: 700 }}>Сезон и суперигра</h3>
          <div className="space-y-4">
            <Field label="Название нового сезона" value={forms.seasonTitle} onChange={(value) => setField("seasonTitle", value)} />
            <button disabled={busy} onClick={() => onAction({ action: "newSeason", title: forms.seasonTitle })} className="w-full px-6 py-4 bg-gradient-to-r from-amber-600 to-yellow-600 text-white rounded-xl" style={{ fontWeight: 700 }}><ButtonContent loading={busy}>Начать новый сезон</ButtonContent></button>
            <Field label="Текст суперигры" value={forms.superPhrase} onChange={(value) => setField("superPhrase", value)} />
            <Field label="Ответ суперигры" value={forms.superAnswer} onChange={(value) => setField("superAnswer", value)} />
            <button disabled={busy} onClick={() => onAction({ action: "supergame", question: forms.superPhrase, answer: forms.superAnswer })} className="w-full px-6 py-4 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-xl" style={{ fontWeight: 700 }}><ButtonContent loading={busy}>Начать суперигру</ButtonContent></button>
          </div>
        </div>
        <div className={panelClass}>
          <h3 className="text-xl text-purple-200 mb-5 uppercase tracking-wide" style={{ fontWeight: 700 }}>Призы</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_150px]">
              <Field label="Личный лимит, ₽" value={forms.rewardLimitRub} onChange={(value) => setField("rewardLimitRub", value)} type="number" />
              <button disabled={busy} onClick={() => onAction({ action: "rewardLimit", rewardLimitRub: Number(forms.rewardLimitRub) })} className="rounded-xl bg-gradient-to-r from-amber-600 to-yellow-600 px-4 py-4 text-white disabled:opacity-40 sm:mt-8" style={{ fontWeight: 800 }}><ButtonContent loading={busy}>Сохранить</ButtonContent></button>
            </div>
            <Field label="Название" value={forms.rewardLabel} onChange={(value) => setField("rewardLabel", value)} />
            <Field label="Описание" value={forms.rewardDescription} onChange={(value) => setField("rewardDescription", value)} />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Цена в очках" value={forms.rewardPoints} onChange={(value) => setField("rewardPoints", value)} type="number" />
              <Field label="Ценность, ₽" value={forms.rewardRub} onChange={(value) => setField("rewardRub", value)} type="number" />
            </div>
            <button disabled={busy} onClick={() => onAction({ action: "reward", label: forms.rewardLabel, description: forms.rewardDescription, pointsCost: Number(forms.rewardPoints), rubleValue: Number(forms.rewardRub), available: true })} className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl" style={{ fontWeight: 700 }}><ButtonContent loading={busy}>Создать приз</ButtonContent></button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlayerSelect({ players, value, onChange }: { players: Snapshot["players"]; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="block text-sm text-gray-300 mb-2 uppercase tracking-wide" style={{ fontWeight: 600 }}>Игрок</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className={inputClass}>
        {players.map((player) => <option key={player.id} value={player.id}>{player.name}</option>)}
      </select>
    </label>
  );
}

function SupergameVotePanel({ snapshot, busy, onVote }: { snapshot: Snapshot; busy: boolean; onVote: (vote: "ACCEPTED" | "DECLINED") => void }) {
  const current = snapshot.players.find((player) => player.id === snapshot.session.membershipId);
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8">
      <div className="relative overflow-hidden rounded-3xl border-2 border-pink-400/50 bg-gradient-to-br from-pink-950/80 via-purple-950/80 to-cyan-950/70 p-5 shadow-[0_0_70px_rgba(236,72,153,0.35)] sm:p-7">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10" />
        <div className="relative grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-8">
          <div>
            <p className="text-pink-200 uppercase tracking-widest mb-2" style={{ fontWeight: 900 }}>Голосование за суперигру</p>
            <h3 className="text-4xl text-white mb-3" style={{ fontWeight: 900 }}>72 часа на финальную загадку</h3>
            <p className="text-purple-200">Согласившиеся играют за множитель призов: успех дает x1.5, провал после 72 часов оставляет x0.5. Отказавшиеся сразу открывают обмен призов.</p>
            {snapshot.session.role === "PLAYER" && current?.supergameVote === "PENDING" && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button disabled={busy} onClick={() => onVote("ACCEPTED")} className="px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white disabled:opacity-40" style={{ fontWeight: 800 }}><ButtonContent loading={busy}>Играю</ButtonContent></button>
                <button disabled={busy} onClick={() => onVote("DECLINED")} className="px-6 py-4 rounded-xl bg-gradient-to-r from-amber-600 to-yellow-600 text-white disabled:opacity-40" style={{ fontWeight: 800 }}><ButtonContent loading={busy}>Забираю призы</ButtonContent></button>
              </div>
            )}
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {snapshot.players.map((player) => (
              <div key={player.id} className="flex flex-col gap-2 rounded-2xl border border-purple-300/30 bg-slate-950/45 p-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-white" style={{ fontWeight: 800 }}>{player.name}</span>
                <span className={`px-3 py-1 rounded-full text-xs uppercase tracking-wide border ${voteClass(player.supergameVote)}`} style={{ fontWeight: 800 }}>{voteLabel(player.supergameVote)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Supergame({ snapshot, revealedLetters, timer }: { snapshot: Snapshot; revealedLetters: Set<string>; timer: string }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="relative mb-10 sm:mb-16">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/40 via-purple-500/40 to-cyan-500/40 blur-[100px] animate-pulse" />
        <div className="relative text-center">
          <div className="mb-4 animate-pulse text-6xl drop-shadow-[0_0_40px_rgba(251,191,36,1)] sm:mb-6 sm:text-8xl">★</div>
          <h2 className="mb-6 animate-pulse bg-gradient-to-r from-pink-200 via-purple-100 to-cyan-200 bg-clip-text text-5xl uppercase tracking-wider text-transparent sm:text-7xl lg:text-8xl" style={{ fontWeight: 900 }}>Суперигра</h2>
          <div className="mx-auto mb-6 h-2 w-40 rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 shadow-[0_0_30px_rgba(168,85,247,0.8)] sm:w-64" />
          <p className="text-xl uppercase tracking-widest text-purple-200 sm:text-3xl" style={{ fontWeight: 700 }}>Финальное испытание сезона</p>
        </div>
      </div>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        <StatCard title="Статус" value={snapshot.season?.supergameActive ? "Активна" : snapshot.season?.supergameVoting ? "Голосование" : "Готово"} icon="⏱" color="pink" subtitle="режим финала" />
        <StatCard title="Таймер" value={timer} icon="⌛" color="gold" subtitle="72 часа после голосования" />
        <StatCard title="Продаж в сезоне" value={snapshot.players.reduce((sum, player) => sum + player.sales, 0)} icon="₽" color="cyan" subtitle={`${snapshot.players.reduce((sum, player) => sum + player.salesAmount, 0).toLocaleString("ru-RU")} ₽`} />
      </div>
      <div className="mb-8 rounded-2xl border-2 border-pink-400/50 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-cyan-500/20 p-5 shadow-[0_0_60px_rgba(236,72,153,0.4)] sm:p-8">
        <h3 className="text-2xl text-pink-200 mb-3 text-center uppercase tracking-wide" style={{ fontWeight: 700 }}>Финальная загадка</h3>
        <p className="mb-6 text-center text-lg text-white sm:text-2xl" style={{ fontWeight: 800 }}>{snapshot.phrase?.question}</p>
        <PhraseBoard phrase={snapshot.phrase?.text || "ФИНАЛЬНАЯ ЗАГАДКА"} revealedLetters={revealedLetters} />
      </div>
    </div>
  );
}

function guessAward(result: SpinResult) {
  return (result.score ?? 0) * 2;
}

function scoreBreakdown(result: SpinResult) {
  if (result.kind === "MULTIPLIER") {
    return `${result.baseBonus ?? 20} базовых баллов за прокрутку × 2 на барабане`;
  }
  if (result.kind === "EMPTY") {
    return `${result.baseBonus ?? 20} базовых баллов за прокрутку, сектор не добавил очков`;
  }
  return `${result.baseBonus ?? 20} базовых баллов за прокрутку + ${result.sectorPoints ?? result.points ?? 0} выпавших баллов`;
}

function FeedbackOverlay({ feedback, onClose }: { feedback: Feedback; onClose: () => void }) {
  const styles = {
    "letter-correct": {
      ring: "border-emerald-300/70 bg-emerald-500/15 text-emerald-100 shadow-[0_0_70px_rgba(16,185,129,0.55)]",
      beam: "from-emerald-300/50 via-cyan-300/35 to-transparent",
      mark: "✓",
    },
    "letter-wrong": {
      ring: "border-rose-300/70 bg-rose-500/15 text-rose-100 shadow-[0_0_70px_rgba(244,63,94,0.55)]",
      beam: "from-rose-300/50 via-pink-300/35 to-transparent",
      mark: "×",
    },
    "letter-repeat": {
      ring: "border-violet-300/70 bg-violet-500/15 text-violet-100 shadow-[0_0_70px_rgba(168,85,247,0.55)]",
      beam: "from-violet-300/50 via-purple-300/35 to-transparent",
      mark: "↺",
    },
    "phrase-wrong": {
      ring: "border-amber-300/70 bg-amber-500/15 text-amber-100 shadow-[0_0_70px_rgba(251,191,36,0.55)]",
      beam: "from-amber-300/50 via-purple-300/35 to-transparent",
      mark: "!",
    },
  }[feedback.kind];

  return (
    <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center px-4 sm:px-6">
      <div className={`absolute inset-0 bg-gradient-radial ${styles.beam} opacity-70 animate-pulse`} />
      <div className={`relative pointer-events-auto w-full max-w-lg rounded-3xl border-2 p-5 text-center backdrop-blur-xl sm:p-8 ${styles.ring}`} style={{ animation: feedback.kind === "letter-wrong" ? "feedbackShake 0.5s ease-out, feedbackFade 10s ease-out forwards" : "feedbackPop 0.55s ease-out, feedbackFade 10s ease-out forwards" }}>
        <button onClick={onClose} className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white/80 hover:bg-white/20" aria-label="Закрыть">
          ×
        </button>
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 text-4xl sm:h-20 sm:w-20 sm:text-5xl" style={{ fontWeight: 900 }}>
          {styles.mark}
        </div>
        <h3 className="mb-2 text-2xl sm:text-3xl" style={{ fontWeight: 900 }}>{feedback.title}</h3>
        <p className="text-base text-white/85">{feedback.detail}</p>
      </div>
      <style jsx>{`
        @keyframes feedbackPop {
          0% { transform: scale(0.78); opacity: 0; }
          60% { transform: scale(1.04); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes feedbackShake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-14px); }
          40% { transform: translateX(12px); }
          60% { transform: translateX(-8px); }
          80% { transform: translateX(6px); }
        }
        @keyframes feedbackFade {
          0%, 72% { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function formatCountdown(raw: string | null | undefined, now: number | null) {
  if (!raw) return { label: "не задан", expired: false };
  if (now === null) return { label: "загрузка", expired: false };
  const diff = new Date(raw).getTime() - now;
  if (diff <= 0) return { label: "00:00:00", expired: true };
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const label = days > 0 ? `${days}д ${pad(hours)}:${pad(minutes)}:${pad(seconds)}` : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  return { label, expired: false };
}

function pad(value: number) {
  return value.toString().padStart(2, "0");
}

function formatDateTime(raw: string) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(raw));
}

function voteLabel(vote: Snapshot["players"][number]["supergameVote"]) {
  if (vote === "ACCEPTED") return "играет";
  if (vote === "DECLINED") return "забирает";
  return "ждет";
}

function voteClass(vote: Snapshot["players"][number]["supergameVote"]) {
  if (vote === "ACCEPTED") return "bg-cyan-500/15 border-cyan-300/45 text-cyan-200";
  if (vote === "DECLINED") return "bg-amber-500/15 border-amber-300/45 text-amber-200";
  return "bg-slate-500/15 border-slate-300/25 text-slate-300";
}
