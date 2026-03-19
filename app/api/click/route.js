import { NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

export async function POST() {
  const total = await kv.incr('mana_global_clicks');
  return NextResponse.json({ total });
}