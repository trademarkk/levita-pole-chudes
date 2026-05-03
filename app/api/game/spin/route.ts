import { getRoomSnapshot, spinWheel } from "@/src/lib/game";
import { fail, ok } from "@/src/lib/http";
import { requireMembership } from "@/src/lib/session";

export async function POST() {
  try {
    const membership = await requireMembership();
    const result = await spinWheel(membership);
    const snapshot = await getRoomSnapshot(membership.id);
    return ok({ result, snapshot });
  } catch (error) {
    const message = error instanceof Error && error.message === "NO_SPINS"
      ? "Нет доступных прокруток"
      : error instanceof Error && error.message === "SUPERGAME_DECLINED"
        ? "SUPERGAME_DECLINED"
        : "Прокрутка недоступна";
    return fail(message, 403);
  }
}
