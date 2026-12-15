import { connection, NextResponse } from "next/server";
import { getPersonalSettings } from "@/lib/store";

export async function GET() {
  await connection();
  return NextResponse.json(await getPersonalSettings(), {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
