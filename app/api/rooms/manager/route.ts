import { getRoomSnapshot, loginManager } from "@/src/lib/game";
import { fail, ok, readJson } from "@/src/lib/http";
import { setSession } from "@/src/lib/session";

export async function POST(request: Request) {
  try {
    const input = await readJson<{ code: string; password: string }>(request);
    if (!input.code || !input.password) return fail("Заполните номер комнаты и пароль");
    const { membership } = await loginManager(input);
    await setSession(membership.id);
    const snapshot = await getRoomSnapshot(membership.id);
    return ok({ snapshot });
  } catch {
    return fail("Комната не найдена или пароль неверный", 401);
  }
}
