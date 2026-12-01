import { redirect } from 'next/navigation';
// Only About and Contact are rebuilt, so the root opens About.
export default function Home() { redirect('/about'); }
