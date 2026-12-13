import { useState } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { guestHouse } from '@/data/guestHouse';

export function ExploreAround() {
  const { nearby, matrimandir } = guestHouse;
  const MatrimandirIcon = matrimandir.icon;
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (title: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <section id="explore" className="scroll-mt-24 overflow-hidden bg-sand-200/60 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Nearby"
          title="Explore around Auroville"
          description="Place to meditate, Sound garden, handmade music, different countries foods, Auroville bakery and calm beach, all a short ride from your hut. Distances and times are from the guest house by scooter or bike."
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {nearby.map(({ title, line, chip, hours, icon: Icon }) => {
            const isFlipped = Boolean(flippedCards[title]);

            return (
              <li key={title} className="flip-card group min-w-0 transition-transform duration-500 hover:-translate-y-1">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleCard(title)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleCard(title);
                    }
                  }}
                  aria-pressed={isFlipped}
                  aria-label={isFlipped ? `${title} details — click to flip back` : `${title} — click to read more`}
                  className={`flip-card-inner grid h-full cursor-pointer rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-500 ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                >
                  {/* Front face */}
                  <div
                    className={`flip-card-face col-start-1 row-start-1 flex min-w-0 flex-col gap-4 rounded-3xl border border-forest-800/10 bg-sand-50 p-5 transition duration-500 group-hover:border-brass-500/60 group-hover:shadow-[0_24px_40px_-24px_rgba(16,35,27,0.45)] sm:gap-5 sm:p-7 ${
                      isFlipped ? 'pointer-events-none' : ''
                    }`}
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest-800 text-brass-300 transition duration-500 group-hover:rotate-6 group-hover:bg-brass-500 group-hover:text-forest-900">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>

                    <h3 className="text-lg font-medium text-forest-900 sm:text-xl">{title}</h3>

                    <div className="mt-auto flex flex-col gap-2">
                      <span className="inline-flex w-fit items-center rounded-full bg-forest-800/5 px-3 py-1.5 text-xs font-medium tracking-wide text-brass-700">
                        {chip}
                      </span>
                      <p className="text-xs leading-[1.5] text-forest-700">{hours}</p>
                    </div>
                  </div>

                  {/* Back face */}
                  <div
                    className={`flip-card-face flip-card-back col-start-1 row-start-1 flex min-w-0 flex-col rounded-3xl border border-brass-500/60 bg-forest-800 p-5 text-sand-50 shadow-[0_24px_40px_-24px_rgba(16,35,27,0.5)] sm:p-7 ${
                      isFlipped ? '' : 'pointer-events-none'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCard(title);
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-sand-50/20 bg-forest-900/40 text-brass-300 transition hover:border-brass-400 hover:bg-brass-500 hover:text-forest-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-300"
                        aria-label={`Flip ${title} card back`}
                      >
                        <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
                      </button>
                    </div>

                    <div className="my-auto pt-4">
                      <h3 className="text-base font-medium text-brass-300 sm:text-lg">{title}</h3>
                      <p className="mt-2.5 text-sm leading-[1.6] text-sand-100 sm:text-base">{line}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="glass-card mt-6 p-6 sm:mt-8 sm:p-8">
          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest-800 text-brass-300">
                <MatrimandirIcon className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl text-forest-900">Planning to visit the Matrimandir Inner Chamber for meditation?</h3>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-brass-700">
                  Just 2 km (about 10 mins by scooter) from the guesthouse.
                </p>
              </div>
            </div>
            <p className="text-base leading-[1.5] text-forest-800">
              Advance booking is mandatory. Please reserve at least 4–5 days before your visit.
            </p>
            <a
              href={matrimandir.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              <ExternalLink className="h-4 w-4" />
              Register for Matrimandir Inner Chamber visit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
