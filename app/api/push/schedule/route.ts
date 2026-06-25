import { NextRequest, NextResponse } from "next/server";
import { scheduleNotification } from "@/lib/push";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { timerId, subscription, title, message, delaySeconds } = body;

    if (!timerId || !subscription || !title || !message || delaySeconds === undefined) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 });
    }

    const delayMs = Math.max(0, delaySeconds * 1000);

    scheduleNotification(timerId, subscription, title, message, delayMs);

    return NextResponse.json({ success: true, message: `Notification scheduled in ${delaySeconds} seconds` });
  } catch (err: any) {
    console.error("Error in POST /api/push/schedule:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
