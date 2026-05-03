import { getRoomSnapshot } from "@/src/lib/game";
import { fail, ok } from "@/src/lib/http";
import { getSessionMembership } from "@/src/lib/session";

export async function GET() {
  const membership = await getSessionMembership();
  if (!membership) return fail("Нет активной сессии", 401);
  const snapshot = await getRoomSnapshot(membership.id);
  return ok({ snapshot });
}
