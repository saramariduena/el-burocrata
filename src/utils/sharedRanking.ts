// Ranking COMPARTIDO entre dispositivos (opcional) usando Supabase.
// Si no hay claves configuradas, el juego sigue usando el ranking local.
// Variables de entorno (se configuran en Vercel):
//   NEXT_PUBLIC_SUPABASE_URL
//   NEXT_PUBLIC_SUPABASE_ANON_KEY

import type { ScoreEntry } from './leaderboard';
import { todayKey } from './leaderboard';

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const TABLE = 'ranking';

export function sharedEnabled(): boolean {
  return !!(URL && KEY);
}

function headers(): Record<string, string> {
  return {
    apikey: KEY as string,
    Authorization: `Bearer ${KEY}`,
    'Content-Type': 'application/json',
  };
}

// Envía el puntaje al ranking compartido (no bloquea el juego si falla).
export async function submitShared(entry: Omit<ScoreEntry, 'day' | 'ts'>): Promise<void> {
  if (!sharedEnabled()) return;
  try {
    await fetch(`${URL}/rest/v1/${TABLE}`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({
        name: (entry.name || 'Anónimo').trim(),
        score: entry.score,
        grade: entry.grade,
        cases: entry.cases,
        correct: entry.correct,
        difficulty: entry.difficulty,
        day: todayKey(),
      }),
    });
  } catch {
    // sin conexión: se ignora, queda el ranking local
  }
}

// Trae el ranking compartido de hoy (mejor puntaje por nombre). null si no se pudo.
export async function fetchSharedToday(): Promise<ScoreEntry[] | null> {
  if (!sharedEnabled()) return null;
  try {
    const q = `?day=eq.${todayKey()}&order=score.desc&limit=200`;
    const r = await fetch(`${URL}/rest/v1/${TABLE}${q}`, { headers: headers() });
    if (!r.ok) return null;
    const rows = (await r.json()) as Array<Record<string, unknown>>;
    const best = new Map<string, ScoreEntry>();
    for (const row of rows) {
      const e: ScoreEntry = {
        name: String(row.name ?? 'Anónimo'),
        score: Number(row.score ?? 0),
        grade: String(row.grade ?? ''),
        cases: Number(row.cases ?? 0),
        correct: Number(row.correct ?? 0),
        difficulty: String(row.difficulty ?? ''),
        day: String(row.day ?? ''),
        ts: Date.parse(String(row.created_at ?? '')) || 0,
      };
      const k = e.name.trim().toLowerCase();
      const prev = best.get(k);
      if (!prev || e.score > prev.score) best.set(k, e);
    }
    return [...best.values()].sort(
      (a, b) => b.score - a.score || b.correct - a.correct || b.cases - a.cases
    );
  } catch {
    return null;
  }
}
