export function diffMs(aIso, bIso) {
  const a = new Date(aIso).getTime();
  const b = new Date(bIso).getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return b - a;
}

export function formatDurationMs(ms) {
  if (ms == null) return '-';
  const abs = Math.abs(ms);
  const sign = ms < 0 ? '-' : '';
  const mins = Math.round(abs / 60000);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h <= 0) return `${sign}${m}m`;
  return `${sign}${h}h ${m}m`;
}

export function computeTat({ dueAtIso, nowIso = new Date().toISOString(), paused = false }) {
  const remainingMs = diffMs(nowIso, dueAtIso);
  if (remainingMs == null) {
    return { state: 'unknown', remainingMs: null, remainingLabel: '-', paused };
  }
  const breached = remainingMs < 0;
  const near = !breached && remainingMs <= 2 * 60 * 60 * 1000; // 2h threshold (configurable)
  const state = paused ? 'paused' : breached ? 'breached' : near ? 'near' : 'ok';
  return { state, remainingMs, remainingLabel: formatDurationMs(remainingMs), paused };
}


