import { NextRequest, NextResponse } from "next/server";

export async function GET(req :NextRequest) {
  try {
    console.log(req)
   
    const res = await fetch(
      "https://api.line.me/v2/bot/followers/ids",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`,
        },
       
      }
    );

    if (!res.ok) {
      const err = await res.text();
      console.error(err);
      return NextResponse.json({ error: err || "LINE API error" }, { status: 500 });
    }
    const resJson = res.json() || {}
    return NextResponse.json({ success: true, ...resJson });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}