import { NextResponse } from "next/server";

export function ok<T>(data: T) {
  return NextResponse.json(data);
}

export function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

export async function readJson<T>(request: Request) {
  return (await request.json()) as T;
}
