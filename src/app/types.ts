export type Snapshot = {
  session: {
    membershipId: string;
    role: "MANAGER" | "PLAYER";
    name: string;
    points: number;
    totalRewardRub: number;
    availableSpins: number;
  };
  room: {
    id: string;
    code: string;
    title: string;
    rewardLimitRub: number;
  };
  season: {
    id: string;
    title: string;
    status: string;
    startDate: string | null;
    endDate: string | null;
    supergameActive: boolean;
    supergameVoting: boolean;
    supergameStartedAt: string | null;
    supergameEndsAt: string | null;
  } | null;
  phrase: {
    id: string;
    question: string;
    text: string;
    status: string;
    revealedLetters: string[];
  } | null;
  futurePhrases: Array<{ id: string; question: string; text: string }>;
  players: Array<{
    id: string;
    name: string;
    rank: number;
    points: number;
    sales: number;
    salesAmount: number;
    openedLetters: number;
    successfulGuesses: number;
    availableSpins: number;
    totalRewardRub: number;
    supergameVote: "PENDING" | "ACCEPTED" | "DECLINED";
    rewardMultiplier: number;
  }>;
  rewards: Array<{
    id: string;
    label: string;
    description: string;
    pointsCost: number;
    rubleValue: number;
    available: boolean;
  }>;
  events: Array<{
    id: string;
    player: string;
    action: string;
    points?: number;
    spinCount?: number;
    timestamp: string;
    type: "spin" | "guess" | "solve" | "sale" | "spins";
  }>;
  sectors: Array<{
    id: string;
    label: string;
    kind: "POINTS" | "MULTIPLIER" | "OPEN_LETTER" | "EMPTY";
    points: number | null;
  }>;
  claims: Array<{
    id: string;
    rewardId: string;
    label: string;
    description: string;
    pointsCost: number;
    rubleValue: number;
    createdAt: string;
    issuedAt: string | null;
  }>;
  selectedRewardClaims: Array<{
    id: string;
    playerName: string;
    rewardId: string;
    label: string;
    description: string;
    pointsCost: number;
    rubleValue: number;
    createdAt: string;
    issuedAt: string | null;
  }>;
  rewardsUnlocked: boolean;
  phraseDeadline: string | null;
};
