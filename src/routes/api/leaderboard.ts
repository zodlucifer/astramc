import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

const leaderboardTypes = {
  kills: { column: 'stat_kills', label: 'Kills' },
  deaths: { column: 'stat_deaths', label: 'Deaths' },
  balance: { column: 'stat_money', label: 'Balance' },
  playtime: { column: 'stat_playtime', label: 'Playtime' },
  kdr: null // handle as calculated after fetch
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { type = 'kills', limit = '20' } = req.query;
    const t = type.toString();
    const l = Math.min(100, parseInt(limit.toString()) || 20);
    let sql;
    if (t === 'kdr') {
      sql = `SELECT s.player, SUM(CASE WHEN s.cat = 'stat_kills' THEN s.value ELSE 0 END) AS kills, SUM(CASE WHEN s.cat = 'stat_deaths' THEN s.value ELSE 0 END) AS deaths FROM statz_stats s GROUP BY s.player HAVING deaths > 0 ORDER BY (kills/deaths) DESC LIMIT ?`;
    } else if (leaderboardTypes[t]) {
      sql = `SELECT s.player, p.playername, SUM(s.value) as score FROM statz_stats s JOIN statz_players p ON s.player = p.uuid WHERE s.cat = ? GROUP BY s.player, p.playername ORDER BY score DESC LIMIT ?`;
    } else {
      res.status(400).json({ error: 'Invalid leaderboard type' });
      return;
    }
    let rows;
    if (t === 'kdr') {
      rows = await query(sql, [l]);
      rows = rows.map(r => ({ username: r.player, kills: r.kills, deaths: r.deaths, kdr: (r.kills / r.deaths).toFixed(2) }));
    } else {
      rows = await query(sql, [leaderboardTypes[t].column, l]);
      rows = rows.map(r => ({ username: r.playername, score: r.score }));
    }
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err?.toString?.() || 'Internal error' });
  }
}
