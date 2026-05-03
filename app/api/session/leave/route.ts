import { ok } from "@/src/lib/http";
import { clearSession } from "@/src/lib/session";

export async function POST() {
  await clearSession();
  return ok({ success: true });
}
