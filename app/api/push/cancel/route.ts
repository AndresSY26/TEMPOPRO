import { NextRequest, NextResponse } from "next/server";
import { cancelNotification } from "@/lib/push";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { timerId } = body;

    if (!timerId) {
      return NextResponse.json({ error: "Missing timerId" }, { status: 400 });
    }

    const canceled = cancelNotification(timerId);

    return NextResponse.json({ success: true, canceled });
  } catch (err: any) {
    console.error("Error in POST /api/push/cancel:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
