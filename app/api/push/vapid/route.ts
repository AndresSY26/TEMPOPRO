import { NextResponse } from "next/server";
import { getVapidKeys } from "@/lib/push";

export async function GET() {
  try {
    const keys = getVapidKeys();
    return NextResponse.json({ publicKey: keys.publicKey });
  } catch (err: any) {
    console.error("Error in GET /api/push/vapid:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
