import { getRoomSnapshot, voteSupergame } from "@/src/lib/game";
import { fail, ok, readJson } from "@/src/lib/http";
import { requireMembership } from "@/src/lib/session";

export async function POST(request: Request) {
  try {
    const input = await readJson<{ vote: "ACCEPTED" | "DECLINED" }>(request);
    const membership = await requireMembership();
    await voteSupergame(membership, input.vote);
    const snapshot = await getRoomSnapshot(membership.id);
    return ok({ snapshot });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Голос не принят";
    return fail(message, 400);
  }
}
