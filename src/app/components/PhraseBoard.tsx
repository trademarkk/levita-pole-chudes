import { LetterTile } from './LetterTile';

interface PhraseBoardProps {
  phrase: string;
  revealedLetters: Set<string>;
  title?: string;
}

export function PhraseBoard({ phrase, revealedLetters, title }: PhraseBoardProps) {
  const words = phrase.toUpperCase().split(' ');
  const uniqueLetters = Array.from(new Set(phrase.toUpperCase().replace(/[^А-ЯЁA-Z]/g, '').split('')));
  const revealedCount = uniqueLetters.filter(l => revealedLetters.has(l)).length;
  const progress = uniqueLetters.length > 0 ? (revealedCount / uniqueLetters.length) * 100 : 0;

  return (
    <div className="relative">
      {/* Dramatic stage lighting beams */}
      <div className="absolute -top-20 left-1/4 w-1 h-20 bg-gradient-to-b from-amber-400/60 to-transparent blur-sm" />
      <div className="absolute -top-20 right-1/4 w-1 h-20 bg-gradient-to-b from-purple-400/60 to-transparent blur-sm" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-2 h-24 bg-gradient-to-b from-pink-400/70 to-transparent blur-sm" />

      {/* Main glow aura */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/40 via-pink-500/40 to-amber-500/40 rounded-3xl blur-3xl animate-pulse" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/20 to-transparent rounded-3xl blur-2xl" />

      <div className="relative bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-3xl p-12 border-4 border-purple-400/40 shadow-[0_0_80px_rgba(168,85,247,0.6),0_0_40px_rgba(236,72,153,0.4),inset_0_2px_40px_rgba(168,85,247,0.1)]">
        {/* Top spotlight effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-b from-white/5 to-transparent rounded-t-3xl" />

        {title && (
          <div className="mb-10 text-center relative">
            <div className="inline-block relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/40 via-purple-400/40 to-pink-400/40 blur-xl" />
              <h3 className="relative text-3xl bg-gradient-to-r from-amber-300 via-purple-300 to-pink-300 bg-clip-text text-transparent uppercase tracking-widest" style={{ fontWeight: 800 }}>
                {title}
              </h3>
            </div>
          </div>
        )}

        {/* Main phrase area with extra dramatic background */}
        <div className="relative bg-gradient-to-br from-black/40 via-purple-950/30 to-black/40 rounded-2xl p-10 border-2 border-purple-500/20 shadow-[inset_0_4px_30px_rgba(0,0,0,0.6)]">
          <div className="flex flex-col gap-6 items-center">
            {words.map((word, wordIndex) => (
              <div key={wordIndex} className="flex gap-3">
                {word.split('').map((letter, letterIndex) => (
                  <LetterTile
                    key={`${wordIndex}-${letterIndex}`}
                    letter={letter}
                    revealed={revealedLetters.has(letter)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Progress indicator */}
        <div className="mt-8 relative">
          <div className="flex items-center justify-between mb-3">
            <span className="text-purple-300 uppercase tracking-wider" style={{ fontWeight: 600 }}>Прогресс</span>
            <span className="text-amber-300 text-xl" style={{ fontWeight: 700 }}>{Math.round(progress)}%</span>
          </div>
          <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden border-2 border-slate-700">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_20px_rgba(251,191,36,0.6)] transition-all duration-1000 relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Corner accent lights */}
      <div className="absolute -top-2 -left-2 w-20 h-20 bg-gradient-to-br from-purple-400/60 to-transparent rounded-full blur-2xl" />
      <div className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-bl from-pink-400/60 to-transparent rounded-full blur-2xl" />
      <div className="absolute -bottom-2 -left-2 w-20 h-20 bg-gradient-to-tr from-amber-400/60 to-transparent rounded-full blur-2xl" />
      <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-tl from-cyan-400/60 to-transparent rounded-full blur-2xl" />
    </div>
  );
}
