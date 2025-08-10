import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const data = await prisma.areaEnsino.findMany({ orderBy: { nome: 'asc' } })
  return NextResponse.json({ success:true, data })
}
