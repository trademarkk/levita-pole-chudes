-- Supabase / PostgreSQL bootstrap for levita-pole-chudes-2
-- Run this in Supabase SQL Editor when direct Prisma migrations are unavailable.

create extension if not exists pgcrypto;

DO $$ BEGIN
  CREATE TYPE "RoomRole" AS ENUM ('MANAGER', 'PLAYER');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "SeasonStatus" AS ENUM ('DRAFT', 'ACTIVE', 'FINISHED');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "PhraseStatus" AS ENUM ('ACTIVE', 'FUTURE', 'SUPERGAME', 'SOLVED');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "EventType" AS ENUM ('ROOM_CREATED', 'PLAYER_JOINED', 'SALE', 'SPINS_ADDED', 'SPIN', 'LETTER', 'PHRASE', 'REWARD', 'SEASON', 'SUPERGAME');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "SupergameVote" AS ENUM ('PENDING', 'ACCEPTED', 'DECLINED');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "WheelSectorKind" AS ENUM ('POINTS', 'MULTIPLIER', 'OPEN_LETTER', 'EMPTY');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS "Room" (
  "id" TEXT NOT NULL,
  "code" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "passwordSalt" TEXT NOT NULL,
  "rewardLimitRub" INTEGER NOT NULL DEFAULT 2000,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Room_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "User" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "RoomMembership" (
  "id" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "role" "RoomRole" NOT NULL,
  "points" INTEGER NOT NULL DEFAULT 0,
  "totalRewardRub" INTEGER NOT NULL DEFAULT 0,
  "salesCount" INTEGER NOT NULL DEFAULT 0,
  "salesAmount" INTEGER NOT NULL DEFAULT 0,
  "successfulGuesses" INTEGER NOT NULL DEFAULT 0,
  "supergameVote" "SupergameVote" NOT NULL DEFAULT 'PENDING',
  "rewardMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "RoomMembership_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "Season" (
  "id" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "status" "SeasonStatus" NOT NULL DEFAULT 'DRAFT',
  "startDate" TIMESTAMP(3),
  "endDate" TIMESTAMP(3),
  "supergameActive" BOOLEAN NOT NULL DEFAULT false,
  "supergameVoting" BOOLEAN NOT NULL DEFAULT false,
  "supergameStartedAt" TIMESTAMP(3),
  "supergameEndsAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Season_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "Phrase" (
  "id" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "seasonId" TEXT,
  "question" TEXT NOT NULL DEFAULT '',
  "text" TEXT NOT NULL,
  "status" "PhraseStatus" NOT NULL DEFAULT 'FUTURE',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "expiresAt" TIMESTAMP(3),
  CONSTRAINT "Phrase_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "Reward" (
  "id" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "label" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "pointsCost" INTEGER NOT NULL,
  "rubleValue" INTEGER NOT NULL,
  "available" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Reward_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "Sale" (
  "id" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "membershipId" TEXT NOT NULL,
  "amount" INTEGER NOT NULL,
  "spinCount" INTEGER NOT NULL DEFAULT 1,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Sale_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "GameEvent" (
  "id" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "membershipId" TEXT,
  "type" "EventType" NOT NULL,
  "message" TEXT NOT NULL,
  "points" INTEGER,
  "spinCount" INTEGER,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "GameEvent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "SpinRight" (
  "id" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "membershipId" TEXT NOT NULL,
  "source" TEXT NOT NULL DEFAULT 'manager',
  "usedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SpinRight_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "WheelSector" (
  "id" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "label" TEXT NOT NULL,
  "kind" "WheelSectorKind" NOT NULL,
  "points" INTEGER,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "position" INTEGER NOT NULL,
  CONSTRAINT "WheelSector_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "Spin" (
  "id" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "membershipId" TEXT NOT NULL,
  "sectorId" TEXT NOT NULL,
  "sectorLabel" TEXT NOT NULL,
  "pointsValue" INTEGER,
  "resolvedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Spin_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "LetterOpen" (
  "id" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "phraseId" TEXT NOT NULL,
  "membershipId" TEXT NOT NULL,
  "spinId" TEXT,
  "letter" TEXT NOT NULL,
  "pointsAwarded" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "LetterOpen_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "RewardClaim" (
  "id" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "membershipId" TEXT NOT NULL,
  "rewardId" TEXT NOT NULL,
  "pointsCost" INTEGER NOT NULL,
  "rubleValue" INTEGER NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "issuedAt" TIMESTAMP(3),
  CONSTRAINT "RewardClaim_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Room_code_key" ON "Room"("code");
CREATE UNIQUE INDEX IF NOT EXISTS "RoomMembership_roomId_userId_key" ON "RoomMembership"("roomId", "userId");
CREATE INDEX IF NOT EXISTS "RoomMembership_roomId_role_idx" ON "RoomMembership"("roomId", "role");
CREATE INDEX IF NOT EXISTS "Season_roomId_status_idx" ON "Season"("roomId", "status");
CREATE INDEX IF NOT EXISTS "Phrase_roomId_status_idx" ON "Phrase"("roomId", "status");
CREATE INDEX IF NOT EXISTS "Reward_roomId_available_idx" ON "Reward"("roomId", "available");
CREATE INDEX IF NOT EXISTS "GameEvent_roomId_createdAt_idx" ON "GameEvent"("roomId", "createdAt");
CREATE INDEX IF NOT EXISTS "SpinRight_roomId_membershipId_usedAt_idx" ON "SpinRight"("roomId", "membershipId", "usedAt");
CREATE UNIQUE INDEX IF NOT EXISTS "WheelSector_roomId_label_key" ON "WheelSector"("roomId", "label");
CREATE INDEX IF NOT EXISTS "WheelSector_roomId_active_idx" ON "WheelSector"("roomId", "active");
CREATE INDEX IF NOT EXISTS "Spin_roomId_membershipId_createdAt_idx" ON "Spin"("roomId", "membershipId", "createdAt");
CREATE UNIQUE INDEX IF NOT EXISTS "LetterOpen_phraseId_letter_key" ON "LetterOpen"("phraseId", "letter");
CREATE INDEX IF NOT EXISTS "LetterOpen_roomId_phraseId_idx" ON "LetterOpen"("roomId", "phraseId");
CREATE INDEX IF NOT EXISTS "RewardClaim_roomId_membershipId_idx" ON "RewardClaim"("roomId", "membershipId");
CREATE INDEX IF NOT EXISTS "RewardClaim_roomId_issuedAt_idx" ON "RewardClaim"("roomId", "issuedAt");
CREATE UNIQUE INDEX IF NOT EXISTS "RewardClaim_pending_once_idx" ON "RewardClaim"("roomId", "membershipId", "rewardId") WHERE "issuedAt" IS NULL;

DO $$ BEGIN
  ALTER TABLE "RoomMembership"
    ADD CONSTRAINT "RoomMembership_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "RoomMembership"
    ADD CONSTRAINT "RoomMembership_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "Season"
    ADD CONSTRAINT "Season_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "Phrase"
    ADD CONSTRAINT "Phrase_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "Phrase"
    ADD CONSTRAINT "Phrase_seasonId_fkey"
    FOREIGN KEY ("seasonId") REFERENCES "Season"("id") ON DELETE SET NULL ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "Reward"
    ADD CONSTRAINT "Reward_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "Sale"
    ADD CONSTRAINT "Sale_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "Sale"
    ADD CONSTRAINT "Sale_membershipId_fkey"
    FOREIGN KEY ("membershipId") REFERENCES "RoomMembership"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "GameEvent"
    ADD CONSTRAINT "GameEvent_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "GameEvent"
    ADD CONSTRAINT "GameEvent_membershipId_fkey"
    FOREIGN KEY ("membershipId") REFERENCES "RoomMembership"("id") ON DELETE SET NULL ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "SpinRight"
    ADD CONSTRAINT "SpinRight_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "SpinRight"
    ADD CONSTRAINT "SpinRight_membershipId_fkey"
    FOREIGN KEY ("membershipId") REFERENCES "RoomMembership"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "WheelSector"
    ADD CONSTRAINT "WheelSector_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "Spin"
    ADD CONSTRAINT "Spin_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "Spin"
    ADD CONSTRAINT "Spin_membershipId_fkey"
    FOREIGN KEY ("membershipId") REFERENCES "RoomMembership"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "Spin"
    ADD CONSTRAINT "Spin_sectorId_fkey"
    FOREIGN KEY ("sectorId") REFERENCES "WheelSector"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "LetterOpen"
    ADD CONSTRAINT "LetterOpen_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "LetterOpen"
    ADD CONSTRAINT "LetterOpen_phraseId_fkey"
    FOREIGN KEY ("phraseId") REFERENCES "Phrase"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "LetterOpen"
    ADD CONSTRAINT "LetterOpen_membershipId_fkey"
    FOREIGN KEY ("membershipId") REFERENCES "RoomMembership"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "LetterOpen"
    ADD CONSTRAINT "LetterOpen_spinId_fkey"
    FOREIGN KEY ("spinId") REFERENCES "Spin"("id") ON DELETE SET NULL ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "RewardClaim"
    ADD CONSTRAINT "RewardClaim_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "RewardClaim"
    ADD CONSTRAINT "RewardClaim_membershipId_fkey"
    FOREIGN KEY ("membershipId") REFERENCES "RoomMembership"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  ALTER TABLE "RewardClaim"
    ADD CONSTRAINT "RewardClaim_rewardId_fkey"
    FOREIGN KEY ("rewardId") REFERENCES "Reward"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN null; END $$;
