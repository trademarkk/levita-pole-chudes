-- AlterTable
ALTER TABLE "RewardClaim" ADD COLUMN "issuedAt" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "RewardClaim_roomId_issuedAt_idx" ON "RewardClaim"("roomId", "issuedAt");

-- One player can have only one pending claim for the same reward in a room.
-- After the manager marks it as issued, issuedAt is set and the reward can be ordered again.
CREATE UNIQUE INDEX "RewardClaim_pending_once_idx"
  ON "RewardClaim"("roomId", "membershipId", "rewardId")
  WHERE "issuedAt" IS NULL;
