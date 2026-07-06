import { NextResponse } from "next/server";
import AfricasTalking from "africastalking";

export async function POST(req: Request) {
  try {
    const { selectedGift, message } = await req.json();

    if (!selectedGift || !message) {
      return NextResponse.json(
        { success: false, error: "Missing gift or message" },
        { status: 400 }
      );
    }

    const africastalking = AfricasTalking({
      username: process.env.AT_USERNAME!,
      apiKey: process.env.AT_API_KEY!,
    });

    const sms = africastalking.SMS;

    await sms.send({
      to: ["+254796023689"],
      message: `Jacob chose: ${selectedGift}\n\nMessage: ${message}`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("SMS ERROR:", error);
    return NextResponse.json(
      { success: false, error: "SMS failed" },
      { status: 500 }
    );
  }
}