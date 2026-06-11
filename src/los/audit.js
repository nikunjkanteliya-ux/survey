import { readJson, writeJson } from './storage';
import { getUser } from './rbac';

const AUDIT_KEY = 'los_audit_events_v1';

export function listAuditEvents({ caseId } = {}) {
  const all = readJson(AUDIT_KEY, []);
  if (!caseId) return all;
  return all.filter((e) => e.caseId === caseId);
}

export function emitAuditEvent(event) {
  const user = getUser();
  const now = new Date().toISOString();

  const enriched = {
    id: `${now}-${Math.random().toString(16).slice(2)}`,
    ts: now,
    user: user?.email || 'unknown',
    role: user?.roleLabel || user?.roleKey || 'unknown',
    ...event,
  };

  const all = readJson(AUDIT_KEY, []);
  all.unshift(enriched);
  writeJson(AUDIT_KEY, all.slice(0, 2000)); // cap for local demo
  return enriched;
}


