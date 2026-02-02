import { NextRequest, NextResponse } from "next/server"

export const dynamic = "force-dynamic" // no caching

import Pusher from "pusher"

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID as string,
  key: process.env.PUSHER_KEY as string,
  secret: process.env.PUSHER_SECRET as string,
  cluster: process.env.PUSHER_CLUSTER as string,
  useTLS: true,
})


export async function POST(req: NextRequest) {
  try {
    console.log('check request',req)
    const payload = await req.json() // webhook data

    console.log("Webhook received:", payload)

    // TODO: process payload (DB, queue, email, etc.)
     await pusher.trigger("global", "webhook", payload)


    return NextResponse.json({ ok: true }, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid payload" },
      { status: 400 }
    )
  }
}