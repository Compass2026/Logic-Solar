import React from 'react';
import { CONSENT_TEXT } from '../lib/lead-core.js';
import { siteData } from '../data/siteData';

// The pieces every lead form shares: the consent box, the bot trap and the
// message shown when a lead could not be sent.

export const ConsentBox: React.FC<{
  checked: boolean;
  error?: string;
  onChange: (consent: { consent: boolean; consentAt: string }) => void;
}> = ({ checked, error, onChange }) => (
  <div>
    <label className="flex gap-3 items-start text-left pt-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={e => onChange({ consent: e.target.checked, consentAt: e.target.checked ? new Date().toISOString() : '' })}
        aria-invalid={Boolean(error)}
        className="mt-1 w-5 h-5 shrink-0 accent-[#1b2a33]"
      />
      <span className="text-[11px] leading-relaxed text-brand-dark/55">{CONSENT_TEXT}</span>
    </label>
    {error && <p className="text-sm text-red-500 font-medium mt-1">{error}</p>}
  </div>
);

// Hidden from people, filled in by bots.
export const Honeypot: React.FC<{ value: string; onChange: (value: string) => void }> = ({ value, onChange }) => (
  <input
    type="text"
    name="company"
    tabIndex={-1}
    autoComplete="off"
    aria-hidden="true"
    value={value}
    onChange={e => onChange(e.target.value)}
    className="absolute -left-[9999px] w-px h-px opacity-0"
  />
);

export const SendFailed: React.FC = () => (
  <p role="alert" className="rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-700 font-medium">
    We couldn't send your request. Please try again, or call us at{' '}
    <a className="underline font-bold" href={`tel:${siteData.contact.phone.replace(/\D/g, '')}`}>{siteData.contact.phone}</a>.
  </p>
);
