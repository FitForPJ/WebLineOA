import { NextRequest, NextResponse } from "next/server";

export async function POST(req :NextRequest) {
  try {
    const { message, name } = await req.json();
   
    const res = await fetch(
      "https://api.line.me/v2/bot/message/broadcast",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`,
        },
        body: JSON.stringify({
          messages: [
            {
              type: "text",
              text: `💬 Web Chat Message\n👤 ${name || "Guest"}\n\n${message}`
            }
          ]
        }),
      }
    );

    if (!res.ok) {
      const err = await res.text();
      console.error(err);
      return NextResponse.json({ error: "LINE API error" }, { status: 500 });
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}