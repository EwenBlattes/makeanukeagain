import { NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

export async function GET() {
  try {
    const total = await kv.get('mana_global_clicks') || 0;
    return NextResponse.json({ total });
  } catch (e) {
    // Vercel KV not configured, return 0
    return NextResponse.json({ total: 0 });
  }
}