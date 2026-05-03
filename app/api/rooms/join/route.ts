import { getRoomSnapshot, joinRoom } from "@/src/lib/game";
import { fail, ok, readJson } from "@/src/lib/http";
import { setSession } from "@/src/lib/session";

export async function POST(request: Request) {
  try {
    const input = await readJson<{ code: string; playerName: string }>(request);
    if (!input.code || !input.playerName) return fail("Заполните номер комнаты и имя");
    const { membership } = await joinRoom(input);
    await setSession(membership.id);
    const snapshot = await getRoomSnapshot(membership.id);
    return ok({ snapshot });
  } catch {
    return fail("Комната не найдена", 401);
  }
}
