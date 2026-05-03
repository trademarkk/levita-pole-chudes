import { claimReward, getRoomSnapshot } from "@/src/lib/game";
import { fail, ok, readJson } from "@/src/lib/http";
import { requireMembership } from "@/src/lib/session";

export async function POST(request: Request) {
  try {
    const input = await readJson<{ rewardId: string }>(request);
    const membership = await requireMembership();
    await claimReward(membership, input.rewardId);
    const snapshot = await getRoomSnapshot(membership.id);
    return ok({ snapshot });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Приз недоступен";
    return fail(message, 400);
  }
}
