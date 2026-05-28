import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

// /api/player?search=USERNAME (fuzzy search by playername)
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { search = '', limit = '20' } = req.query;
    if (!search || typeof search !== 'string') {
      res.status(400).json({ error: 'Missing search term' });
      return;
    }
    const l = Math.min(50, parseInt(limit.toString()) || 20);
    const players = await query(
      `SELECT uuid, playername FROM statz_players WHERE playername LIKE ? ORDER BY playername ASC LIMIT ?`,
      [`%${search}%`, l]
    );
    res.status(200).json(players.map((p: any) => ({ uuid: p.uuid, username: p.playername })));
  } catch (err) {
    res.status(500).json({ error: err?.toString?.() || 'Internal error' });
  }
}
