import { NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

export async function POST() {
  await kv.set('mana_global_clicks', 0);
  return NextResponse.json({ total: 0 });
}
