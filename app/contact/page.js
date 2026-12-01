import { FaFacebookF, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaEnvelope, FaClock } from 'react-icons/fa';
import ContactForm from '../components/ContactForm';
import { EMAIL, SOCIAL } from '../../lib/site';

export const metadata = {
  title: 'Contact',
  description: 'Start a project with Cultre Boat. Tell us about your brand and what you need: strategy, PR, social media or design.',
};

const next = [
  'We read your message and look at your brand.',
  'We reply within two working days.',
  'We set up a call to talk through your goals.',
];
const icons = { Facebook: FaFacebookF, Instagram: FaInstagram, LinkedIn: FaLinkedinIn };

const Row = ({ icon: Icon, label, children }) => (
  <div className="flex items-start gap-4">
    <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-buoy">
      <Icon />
    </span>
    <div>
      <p className="text-sm uppercase tracking-wide text-slate-300">{label}</p>
      <div className="text-lg font-semibold">{children}</div>
    </div>
  </div>
);

export default function Contact() {
  return (
    <section className="section bg-navy text-white">
      <div className="wrap grid items-start gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-buoy">Contact</p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">Tell us about your project.</h1>
          <p className="mt-5 max-w-md text-lg text-slate-200">
            Share a few details and we'll find out how we can help your business grow.
          </p>

          <div className="mt-10 space-y-6">
            <Row icon={FaEnvelope} label="Email">
              <a className="underline decoration-buoy decoration-2 underline-offset-4 hover:text-buoy" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </Row>
            <Row icon={FaMapMarkerAlt} label="Our office">Delhi, India</Row>
            <Row icon={FaClock} label="Reply time">Within two working days</Row>
          </div>

          <ul className="mt-8 flex gap-3">
            {SOCIAL.map((s) => {
              const Icon = icons[s.label];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-12 w-12 place-items-center rounded-full bg-white text-xl text-navy transition hover:-translate-y-1 hover:bg-buoy"
                  >
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>

          <h2 className="mb-4 mt-12 font-display text-2xl font-semibold">What happens next</h2>
          <ol className="space-y-3">
            {next.map((n, i) => (
              <li key={n} className="flex items-center gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-buoy font-bold text-ink">{i + 1}</span>
                <span>{n}</span>
              </li>
            ))}
          </ol>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}