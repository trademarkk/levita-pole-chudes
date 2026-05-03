import { GameClient } from "@/src/app/GameClient";
import { getRoomSnapshot } from "@/src/lib/game";
import { getSessionMembership } from "@/src/lib/session";

export default async function Home() {
  const membership = await getSessionMembership();
  const snapshot = membership ? await getRoomSnapshot(membership.id) : null;
  return <GameClient initialSnapshot={snapshot} />;
}
