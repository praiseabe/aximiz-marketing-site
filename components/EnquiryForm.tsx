'use client';
import { FormEvent, useState } from 'react';
import { site } from '@/lib/site';

type Select = { name: string; label: string; options: string[] };

type Props = {
  subject: string; // shown in the email you receive
  submitLabel?: string;
  successMessage: string;
  selects?: Select[];
  dark?: boolean;
};

// Enquiries are delivered by Web3Forms (free). Set NEXT_PUBLIC_WEB3FORMS_KEY in Vercel.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function EnquiryForm({ subject, submitLabel = 'Send message', successMessage, selects = [], dark }: Props) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (!ACCESS_KEY) {
      setState('error');
      return;
    }
    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: ACCESS_KEY, subject: `Website enquiry: ${subject}`, from_name: 'Aximiz Marketing website' }),
      });
      const json = await res.json();
      if (json.success) {
        setState('sent');
        form.reset();
      } else setState('error');
    } catch {
      setState('error');
    }
  }

  const label = `block text-xs font-semibold uppercase tracking-[0.14em] mb-2 ${dark ? 'text-white/70' : 'text-muted'}`;
  const field = `field ${dark ? '!bg-transparent !border-white/25 !text-paper focus:!border-paper placeholder:!text-white/40' : ''}`;

  if (state === 'sent') {
    return (
      <div role="status" className={`border p-8 ${dark ? 'border-white/25' : 'border-ink'}`}>
        <p className="font-display text-2xl font-bold">{successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <input type="hidden" name="enquiry_about" value={subject} />
      <div>
        <label htmlFor={`name-${subject}`} className={label}>Name</label>
        <input id={`name-${subject}`} name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor={`company-${subject}`} className={label}>Company</label>
        <input id={`company-${subject}`} name="company" autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor={`email-${subject}`} className={label}>Email</label>
        <input id={`email-${subject}`} name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor={`phone-${subject}`} className={label}>Phone (optional)</label>
        <input id={`phone-${subject}`} name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      {selects.map((s) => (
        <div key={s.name}>
          <label htmlFor={`${s.name}-${subject}`} className={label}>{s.label}</label>
          <select id={`${s.name}-${subject}`} name={s.name} className={field} defaultValue="">
            <option value="" disabled>Select…</option>
            {s.options.map((o) => (<option key={o} value={o}>{o}</option>))}
          </select>
        </div>
      ))}
      <div className="sm:col-span-2">
        <label htmlFor={`message-${subject}`} className={label}>Message</label>
        <textarea id={`message-${subject}`} name="message" rows={5} className={field} />
      </div>
      <div className="sm:col-span-2 flex items-start gap-3">
        <input id={`consent-${subject}`} name="consent" type="checkbox" value="yes" required className="mt-1 h-4 w-4 accent-ink" />
        <label htmlFor={`consent-${subject}`} className="text-sm">I agree to be contacted about my enquiry.</label>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === 'sending'} className={dark ? 'btn-invert' : 'btn-dark'}>
          {state === 'sending' ? 'Sending…' : submitLabel}
        </button>
        {state === 'error' && (
          <p role="alert" className="mt-4 text-sm">
            Sorry, your message could not be sent. Please email us at{' '}
            <a className="underline" href={`mailto:${site.emails.hello}`}>{site.emails.hello}</a> or call {site.phone}.
          </p>
        )}
      </div>
    </form>
  );
}
