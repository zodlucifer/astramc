import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

// /api/online - get players online RIGHT NOW
export default async function handler(_: NextApiRequest, res: NextApiResponse) {
  try {
    // This table name is commonly used by Statz: online_players or current_players
    // Try both (auto-detection preferred in production)
    let rows = [];
    try { rows = await query(`SELECT playername FROM online_players`); } catch {}
    if (!rows.length) { try { rows = await query(`SELECT playername FROM current_players`); } catch {} }
    res.status(200).json(rows.map((r: any) => r.playername));
  } catch (err) {
    res.status(500).json({ error: err?.toString?.() || 'Internal error' });
  }
}
