import { NextResponse } from "next/server";
import AfricasTalking from "africastalking";

export async function POST() {
  try {
    const africastalking = AfricasTalking({
      username: process.env.AT_USERNAME!,
      apiKey: process.env.AT_API_KEY!,
    });

    const airtime = africastalking.AIRTIME;

    const result = await airtime.send({
      recipients: [
        {
          phoneNumber: "+254796023689",
          currencyCode: "KES",
          amount: "KES 2",
        },
      ],
    });

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("Airtime error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send airtime",
      },
      { status: 500 }
    );
  }
}