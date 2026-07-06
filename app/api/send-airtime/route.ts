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
          amount: 1,
        },
      ],
    });

    console.log("AIRTIME RESULT:", JSON.stringify(result, null, 2));

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("AIRTIME ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send airtime",
        error: String(error),
      },
      { status: 500 }
    );
  }
}