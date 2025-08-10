import { NextResponse } from 'next/server'
import { generateSchedule } from '../../../../server/schedule/generator'

export async function POST(req: Request) {
  const payload = await req.json()
  const result = await generateSchedule(payload)
  return NextResponse.json({ success: true, data: result })
}
