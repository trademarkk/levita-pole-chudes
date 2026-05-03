import { createRoom, getRoomSnapshot } from "@/src/lib/game";
import { fail, ok, readJson } from "@/src/lib/http";
import { setSession } from "@/src/lib/session";

export async function POST(request: Request) {
  try {
    const input = await readJson<{ title: string; password: string }>(request);
    if (!input.password || input.password.length < 4) return fail("Пароль должен быть не короче 4 символов");
    const { membership } = await createRoom(input);
    await setSession(membership.id);
    const snapshot = await getRoomSnapshot(membership.id);
    return ok({ snapshot });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Не удалось создать комнату", 500);
  }
}
