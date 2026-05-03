import { getRoomSnapshot, openLetter } from "@/src/lib/game";
import { fail, ok, readJson } from "@/src/lib/http";
import { requireMembership } from "@/src/lib/session";

export async function POST(request: Request) {
  try {
    const input = await readJson<{ spinId: string; letter: string }>(request);
    const membership = await requireMembership();
    const result = await openLetter(membership, input);
    const snapshot = await getRoomSnapshot(membership.id);
    return ok({ result, snapshot });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Буква не принята";
    return fail(message, 400);
  }
}
