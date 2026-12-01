import Link from 'next/link';
import { NAV, SOCIAL, EMAIL } from '../../lib/site';

const col = 'mb-3 font-display text-lg font-semibold text-white';
const a = 'text-slate-300 hover:text-buoy hover:underline underline-offset-4';

export default function Footer() {
    return (
        <footer className="bg-ink py-12 text-slate-300">
            <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
                <div>
                    <p className="font-display text-2xl font-bold text-white">Cultre Boat</p>
                    <p className="mt-2 max-w-xs">A creative studio for brand strategy and digital creation.</p>
                </div>
                <div>
                    <p className={col}>Follow</p>
                    <ul className="space-y-2">{SOCIAL.map((s) => <li key={s.label}><a className={a} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul></div>
                <div><p className={col}>Say hello</p><a className={a} href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
            </div>
            <p className="wrap mt-4 border-t border-white/15 pt-4 text-sm">© {new Date().getFullYear()} Cultre Boat</p>
        </footer>
    );
}
