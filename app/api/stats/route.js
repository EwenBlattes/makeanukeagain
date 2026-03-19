import { NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

export async function GET() {
  const total = await kv.get('mana_global_clicks') || 0;
  return NextResponse.json({ total });
}