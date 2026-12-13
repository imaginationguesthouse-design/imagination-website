import { ArrowDown, ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { guestHouse } from '@/data/guestHouse';

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
      <img
        src={guestHouse.images.hero}
        alt="Thatched-roof guest huts beside a tropical garden at dusk"
        className="absolute inset-0 -z-20 h-full w-full animate-[fadeUp_1.6s_ease-out_both] object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-900/70 via-forest-900/30 to-forest-900/90" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(16,35,27,0.85)_0%,_transparent_60%)]" />

      <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-32 sm:px-6 sm:pb-16 sm:pt-36 lg:px-8 lg:pb-24">
        <div className="max-w-3xl animate-fadeUp">
          <span className="eyebrow !text-brass-300">Thatched roof huts near Auroville</span>
          <h1 className="mt-6 max-w-full text-[2.25rem] leading-[1.05] text-sand-50 sm:text-6xl lg:text-7xl">
            <span className="inline-flex flex-col items-start">
              <span
                className="text-[0.34em] leading-none tracking-wide text-sand-50"
                style={{ fontFamily: "'Koblenz Pro', sans-serif" }}
              >
                The
              </span>
              <span
                className="leading-[0.95] tracking-wide text-sand-50"
                style={{ fontFamily: "'Koblenz Pro', sans-serif" }}
              >
                iMAGiNATiON
              </span>
              <span
                className="mt-1 self-center text-[0.65em] font-normal leading-tight text-brass-300"
                style={{ fontFamily: "'Zecfulmatos', cursive" }}
              >
                Guest House
              </span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-[1.5] text-sand-200 sm:text-lg">
            {guestHouse.tagline}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#hut" className="btn-outline">
              Explore your hut
              <ArrowDown className="h-4 w-4" />
            </a>
            <a href={guestHouse.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageCircle className="h-4 w-4" />
              Book on WhatsApp
            </a>
          </div>
        </div>

        <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-sand-50/15 bg-sand-50/10 backdrop-blur-md sm:mt-16 sm:grid-cols-3">
          <HeroFact label="Check-in" value={guestHouse.checkIn.time} />
          <HeroFact label="Check-out" value={guestHouse.checkOut.time} />
          <HeroFact
            label="Location"
            value={guestHouse.location}
            href={guestHouse.mapsUrl}
            className="col-span-2 sm:col-span-1"
          />
        </dl>
      </div>
    </section>
  );
}

type HeroFactProps = {
  label: string;
  value: string;
  href?: string;
  className?: string;
};

function HeroFact({ label, value, href, className = '' }: HeroFactProps) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex h-full flex-col gap-1.5 bg-forest-900/40 p-5 transition-colors duration-300 hover:bg-forest-900/65 sm:p-6 ${className}`}
      >
        <dt className="flex items-center justify-between text-[0.68rem] uppercase tracking-[0.24em] text-brass-300">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {label}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </dt>
        <dd className="my-auto font-display text-2xl text-sand-50 sm:text-3xl">{value}</dd>
        <span className="mt-1 text-xs tracking-wide text-brass-300/90 underline-offset-4 group-hover:underline">
          View on Google Maps
        </span>
      </a>
    );
  }

  return (
    <div className={`flex h-full flex-col gap-1.5 bg-forest-900/40 p-5 sm:p-6 ${className}`}>
      <dt className="text-[0.68rem] uppercase tracking-[0.24em] text-brass-300">{label}</dt>
      <dd className="my-auto font-display text-2xl text-sand-50 sm:text-3xl">{value}</dd>
    </div>
  );
}
