import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";
import { prisma } from "@/src/lib/prisma";
import type { RoomRole } from "@prisma/client";

const COOKIE_NAME = "pdc_session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

type SessionPayload = {
  membershipId: string;
  issuedAt: number;
};

export async function setSession(membershipId: string) {
  const cookieStore = await cookies();
  const payload = encodePayload({ membershipId, issuedAt: Date.now() });
  const value = `${payload}.${signPayload(payload)}`;
  cookieStore.set(COOKIE_NAME, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getSessionMembership() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(COOKIE_NAME)?.value;
  if (!raw) return null;

  try {
    const payload = verifySessionCookie(raw);
    if (!payload.membershipId) return null;
    return prisma.roomMembership.findUnique({
      where: { id: payload.membershipId },
      include: {
        user: true,
        room: true,
      },
    });
  } catch {
    return null;
  }
}

export async function requireMembership(role?: RoomRole) {
  const membership = await getSessionMembership();
  if (!membership || (role && membership.role !== role)) {
    throw new Error("FORBIDDEN");
  }
  return membership;
}

function encodePayload(payload: SessionPayload) {
  return Buffer.from(JSON.stringify(payload)).toString("base64url");
}

function verifySessionCookie(raw: string): SessionPayload {
  const [payload, signature] = raw.split(".");
  if (!payload || !signature || !isValidSignature(payload, signature)) {
    throw new Error("INVALID_SESSION");
  }
  const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as SessionPayload;
  if (!parsed.issuedAt || Date.now() - parsed.issuedAt > COOKIE_MAX_AGE * 1000) {
    throw new Error("EXPIRED_SESSION");
  }
  return parsed;
}

function signPayload(payload: string) {
  return createHmac("sha256", getSessionSecret()).update(payload).digest("base64url");
}

function isValidSignature(payload: string, signature: string) {
  const expected = signPayload(payload);
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET_REQUIRED");
  return "dev-only-session-secret-change-me";
}
