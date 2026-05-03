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
      <div className="absolute -top-12 left-1/4 h-12 w-1 bg-gradient-to-b from-amber-400/60 to-transparent blur-sm sm:-top-20 sm:h-20" />
      <div className="absolute -top-12 right-1/4 h-12 w-1 bg-gradient-to-b from-purple-400/60 to-transparent blur-sm sm:-top-20 sm:h-20" />
      <div className="absolute -top-14 left-1/2 h-14 w-2 -translate-x-1/2 bg-gradient-to-b from-pink-400/70 to-transparent blur-sm sm:-top-24 sm:h-24" />

      {/* Main glow aura */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/40 via-pink-500/40 to-amber-500/40 rounded-3xl blur-3xl animate-pulse" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/20 to-transparent rounded-3xl blur-2xl" />

      <div className="relative rounded-3xl border-2 border-purple-400/40 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-5 shadow-[0_0_80px_rgba(168,85,247,0.6),0_0_40px_rgba(236,72,153,0.4),inset_0_2px_40px_rgba(168,85,247,0.1)] sm:border-4 sm:p-8 lg:p-12">
        {/* Top spotlight effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-b from-white/5 to-transparent rounded-t-3xl" />

        {title && (
          <div className="relative mb-6 text-center sm:mb-8 lg:mb-10">
            <div className="inline-block relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/40 via-purple-400/40 to-pink-400/40 blur-xl" />
              <h3 className="relative bg-gradient-to-r from-amber-300 via-purple-300 to-pink-300 bg-clip-text text-xl uppercase tracking-widest text-transparent sm:text-2xl lg:text-3xl" style={{ fontWeight: 800 }}>
                {title}
              </h3>
            </div>
          </div>
        )}

        {/* Main phrase area with extra dramatic background */}
        <div className="relative overflow-x-auto rounded-2xl border-2 border-purple-500/20 bg-gradient-to-br from-black/40 via-purple-950/30 to-black/40 p-4 shadow-[inset_0_4px_30px_rgba(0,0,0,0.6)] sm:p-7 lg:p-10">
          <div className="flex min-w-0 flex-col items-center gap-3 sm:gap-5 lg:gap-6">
            {words.map((word, wordIndex) => (
              <div key={wordIndex} className="flex max-w-full flex-wrap justify-center gap-1.5 sm:gap-2 lg:gap-3">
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
        <div className="relative mt-6 sm:mt-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-purple-300 uppercase tracking-wider" style={{ fontWeight: 600 }}>Прогресс</span>
            <span className="text-lg text-amber-300 sm:text-xl" style={{ fontWeight: 700 }}>{Math.round(progress)}%</span>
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
      <div className="absolute -top-2 -left-2 h-12 w-12 rounded-full bg-gradient-to-br from-purple-400/60 to-transparent blur-2xl sm:h-20 sm:w-20" />
      <div className="absolute -top-2 -right-2 h-12 w-12 rounded-full bg-gradient-to-bl from-pink-400/60 to-transparent blur-2xl sm:h-20 sm:w-20" />
      <div className="absolute -bottom-2 -left-2 h-12 w-12 rounded-full bg-gradient-to-tr from-amber-400/60 to-transparent blur-2xl sm:h-20 sm:w-20" />
      <div className="absolute -bottom-2 -right-2 h-12 w-12 rounded-full bg-gradient-to-tl from-cyan-400/60 to-transparent blur-2xl sm:h-20 sm:w-20" />
    </div>
  );
}
