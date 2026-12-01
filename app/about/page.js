import Image from 'next/image';
import Link from 'next/link';
import Testimonials from '../components/Testimonials';

export const metadata = {
  title: 'About',
  description: 'Cultre Boat is a creative studio of marketers, copywriters, thinkers, social media enthusiasts and visual designers. 10+ years, 50+ brands.',
};

const people = ['Marketers', 'Copywriters', 'Thinkers', 'Social media enthusiasts', 'Visual designers'];

// TODO: replace width/height with each file's real pixel size.
const photos = [
  { src: '/images/team1.jpeg', alt: 'Cultre Boat team at work in the studio', width: 1920, height: 1280 },
  { src: '/images/team2.jpg', alt: 'Team members discussing a project', width: 1280, height: 1920 },
  { src: '/images/team3.jpg', alt: 'Two Cultre Boat team members during a shoot', width: 1280, height: 1920 },
];

const steps = [
  ['Decode the brand', 'Positioning and strategy that define who the brand is and who it speaks to.'],
  ['Shape the identity', 'Identity, visual vocabulary and tone of voice that carry the story consistently.'],
  ['Create across media', 'Print and digital design, campaigns and collaterals built from one brand system.'],
  ['Amplify and grow', 'Content, influencer collaboration and creative consultancy that build retention.'],
];

const work = [
  ['Design', 'https://www.cultreboat.com/design', 'Print and digital design, campaigns and collaterals.'],
  ['PR', 'https://www.cultreboat.com/PR', 'Stories that put the brand in front of the right people.'],
  ['Social', 'https://www.cultreboat.com/social-scroll', 'Content, management and influencer collaboration.'],
];

const h2 = 'font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl mb-4';

const Photo = ({ p }) => (
  <Image
    src={p.src}
    alt={p.alt}
    width={p.width}
    height={p.height}
    sizes="(min-width: 768px) 50vw, 100vw"
    className="h-auto w-full rounded-md"
  />
);

export default function About() {
  return (
    <>
      <section className="bg-navy pt-12 text-white md:pt-16">
        <div className="wrap">
          <h1 className="max-w-[15ch] font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-8xl">
            Everybody loves a good story. We love to build them.
          </h1>
          <p className="mt-6 max-w-xl text-xl text-slate-200">
            We're a creative studio for brand strategy and digital creation. We work closely with each client to build meaningful digital experiences.
          </p>
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" className="mt-12 block h-20 w-full">
          <path className="fill-white" d="M0 40Q180 0 360 40T720 40T1080 40T1440 40V80H0Z" />
        </svg>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className={h2}>Our studio</h2>
          <p className="max-w-xl">
            We're marketers, copywriters, thinkers, social media enthusiasts, visual designers and, most importantly, communicators.
          </p>
          <ul className="my-5 flex flex-wrap gap-2">
            {people.map((p) => (
              <li key={p} className="rounded-full border-[1.5px] border-navy px-4 py-1">{p}</li>
            ))}
          </ul>
          <dl className="mt-8 flex gap-12 text-navy">
            <div>
              <dt className="sr-only">Years in business</dt>
              <dd className="font-display text-6xl font-bold">10+</dd>
              <span>years in business</span>
            </div>
            <div>
              <dt className="sr-only">Brands served</dt>
              <dd className="font-display text-6xl font-bold">50+</dd>
              <span>brands served</span>
            </div>
          </dl>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="wrap">
          <h2 className={h2}>Behind the scenes</h2>
          <div className="mt-6 grid items-start gap-4 md:grid-cols-2">
            <div className="grid gap-4">
              <Photo p={photos[0]} />
              <Photo p={photos[1]} />
            </div>
            <Photo p={photos[2]} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className={h2}>How we work</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t-[3px] border-navy pt-4">
                <span className="font-display font-bold text-navy">{i + 1}</span>
                <h3 className="my-1 font-display text-2xl font-semibold">{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials />

      <section className="section bg-mist">
        <div className="wrap">
          <h2 className={h2}>See the work</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {work.map(([t, href, d]) => (
              <li key={t}>
                <a href={href} className="group block h-full rounded-lg border-[1.5px] border-line bg-white p-6 hover:border-navy">
                  <h3 className="font-display text-2xl font-semibold">{t}</h3>
                  <p className="mt-2">{d}</p>
                  <span className="mt-4 inline-block font-semibold text-navy group-hover:underline">View {t} projects</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-buoy">
        <div className="wrap">
          <h2 className={h2}>Have a story to tell?</h2>
          <p>Tell us about your brand and we'll suggest where to start.</p>
          <Link href="/contact" className="btn mt-5">Start a project</Link>
        </div>
      </section>
    </>
  );
}