import {
  addFuturePhrase,
  addSpinRights,
  createPlayer,
  decreasePlayerPoints,
  deleteReward,
  getRoomSnapshot,
  markRewardClaimIssued,
  registerSale,
  setRewardLimit,
  setActivePhrase,
  startNewSeason,
  startSupergame,
  upsertReward,
} from "@/src/lib/game";
import { fail, ok, readJson } from "@/src/lib/http";
import { requireMembership } from "@/src/lib/session";

type ManagerAction =
  | { action: "addSpins"; playerMembershipId: string; count: number }
  | { action: "createPlayer"; playerName: string }
  | { action: "sale"; playerMembershipId: string; amount: number }
  | { action: "decreasePoints"; playerMembershipId: string; points: number }
  | { action: "rewardLimit"; rewardLimitRub: number }
  | { action: "activePhrase"; question: string; answer: string; text?: string }
  | { action: "futurePhrase"; question: string; answer: string; text?: string }
  | { action: "newSeason"; title: string }
  | { action: "supergame"; question: string; answer: string; text?: string }
  | {
      action: "reward";
      id?: string;
      label: string;
      description: string;
      pointsCost: number;
      rubleValue: number;
      available: boolean;
    }
  | { action: "deleteReward"; rewardId: string }
  | { action: "issueRewardClaim"; claimId: string };

export async function POST(request: Request) {
  try {
    const input = await readJson<ManagerAction>(request);
    const manager = await requireMembership("MANAGER");

    if (input.action === "addSpins") await addSpinRights(manager, input.playerMembershipId, input.count);
    if (input.action === "createPlayer") await createPlayer(manager, input.playerName);
    if (input.action === "sale") await registerSale(manager, input.playerMembershipId, input.amount);
    if (input.action === "decreasePoints") await decreasePlayerPoints(manager, input.playerMembershipId, input.points);
    if (input.action === "rewardLimit") await setRewardLimit(manager, input.rewardLimitRub);
    if (input.action === "activePhrase") await setActivePhrase(manager, { question: input.question ?? "", answer: input.answer ?? input.text ?? "" });
    if (input.action === "futurePhrase") await addFuturePhrase(manager, { question: input.question ?? "", answer: input.answer ?? input.text ?? "" });
    if (input.action === "newSeason") await startNewSeason(manager, input.title);
    if (input.action === "supergame") await startSupergame(manager, { question: input.question ?? "", answer: input.answer ?? input.text ?? "" });
    if (input.action === "reward") await upsertReward(manager, input);
    if (input.action === "deleteReward") await deleteReward(manager, input.rewardId);
    if (input.action === "issueRewardClaim") await markRewardClaimIssued(manager, input.claimId);

    const snapshot = await getRoomSnapshot(manager.id);
    return ok({ snapshot });
  } catch (error) {
    const message = error instanceof Error && error.message === "FORBIDDEN" ? "Доступ только для руководителя" : "Действие не выполнено";
    return fail(message, 403);
  }
}
