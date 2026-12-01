'use client';
import { useState } from 'react';
import { EMAIL } from '../../lib/site';

// TODO: create a free form at formspree.io and set NEXT_PUBLIC_FORMSPREE_URL (e.g. in .env.local and in Vercel).
const ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_URL || 'https://formspree.io/f/YOUR_FORM_ID';
const needs = ['Brand strategy', 'PR', 'Social media', 'Design and digital creation'];
const empty = { name: '', email: '', phone: '', need: '', message: '' };

const rules = {
    name: (v) => (v.trim() ? '' : 'Enter your name.'),
    email: (v) => (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? '' : 'Enter a valid email, like name@company.com.'),
    phone: (v) => (!v.trim() || /^\+?[\d\s-]{8,15}$/.test(v) ? '' : 'Enter a valid phone number, or leave it empty.'),
    need: (v) => (v ? '' : 'Choose what you need help with.'),
    message: (v) => (v.trim().length >= 10 ? '' : 'Tell us a little more (at least 10 characters).'),
};

const field = (bad) =>
    `w-full rounded-md border-[1.5px] bg-white px-3 py-3 text-ink placeholder:text-slate-500 focus-visible:border-navy ${bad ? 'border-red-700' : 'border-slate-400'}`;

export default function ContactForm() {
    const [vals, setVals] = useState(empty);
    const [errs, setErrs] = useState({});
    const [status, setStatus] = useState(null); // 'sending' | 'ok' | 'bad'
    const set = (k) => (e) => setVals({ ...vals, [k]: e.target.value });
    const check = (k) => { const m = rules[k](vals[k]); setErrs((p) => ({ ...p, [k]: m })); return !m; };

    async function submit(e) {
        e.preventDefault();
        const bad = Object.keys(rules).filter((k) => !check(k));
        if (bad.length) { document.getElementById(bad[0])?.focus(); return; }
        setStatus('sending');
        try {
            const r = await fetch(ENDPOINT, {
                method: 'POST',
                headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify(vals),
            });
            if (!r.ok) throw new Error();
            setVals(empty); setStatus('ok');
        } catch { setStatus('bad'); }
    }

    const row = (k, label, input) => (
        <div>
            <label htmlFor={k} className="mb-1 block font-semibold">{label}</label>
            {input}
            <p id={`${k}-err`} className="min-h-[1.2em] text-sm text-red-700">{errs[k]}</p>
        </div>
    );
    const common = (k) => ({
        id: k, name: k, value: vals[k], onChange: set(k), onBlur: () => check(k),
        'aria-invalid': !!errs[k], 'aria-describedby': `${k}-err`, className: field(errs[k]),
    });

    return (
        <form onSubmit={submit} noValidate className="grid gap-3 rounded-xl bg-white p-6 text-ink shadow-xl md:p-9">
            {row('name', 'Name', <input {...common('name')} autoComplete="name" placeholder="Your full name" />)}
            {row('email', 'Email', <input {...common('email')} type="email" autoComplete="email" placeholder="you@example.com" />)}
            {row('phone', 'Contact number (optional)', <input {...common('phone')} type="tel" autoComplete="tel" placeholder="+91 98765 43210" />)}
            {row('need', 'What do you need?', <select {...common('need')}><option value="">Choose one</option>{needs.map((n) => <option key={n}>{n}</option>)}</select>)}
            {row('message', 'Describe your project', <textarea {...common('message')} rows={5} placeholder="Tell us about your brand and what you need." />)}
            <div role="status" tabIndex={-1}>
                {status === 'ok' && <p className="rounded-md bg-green-100 p-3">Message sent. We reply within two working days.</p>}
                {status === 'bad' && <p className="rounded-md bg-red-100 p-3">Message not sent. Check your connection and try again, or email {EMAIL}.</p>}
            </div>
            <button className="btn justify-self-start" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
        </form>
    );
}