import { readAttribution } from './attribution';

export const newSubmissionId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
};

export const track = (event: string, params: Record<string, unknown> = {}) => {
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.('event', event, params);
};

export type LeadResult =
  | { outcome: 'sent'; test: boolean }
  | { outcome: 'invalid'; errors: Record<string, string> }
  | { outcome: 'failed' };

// Posts one lead to /api/lead, which sends it on to Logic (docs/lead-intake.md).
export async function submitLead(lead: Record<string, unknown>): Promise<LeadResult> {
  try {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...lead, attribution: readAttribution(), pageUrl: window.location.href }),
    });
    const json = await res.json().catch(() => null);
    if (res.ok && json?.ok) return { outcome: 'sent', test: Boolean(json.test) };
    if (res.status === 400 && json?.errors && Object.keys(json.errors).length) return { outcome: 'invalid', errors: json.errors };
    return { outcome: 'failed' };
  } catch {
    return { outcome: 'failed' };
  }
}
