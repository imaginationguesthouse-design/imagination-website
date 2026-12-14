import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Home, BrickWall, TreePine, Palmtree } from 'lucide-react';

type MaterialCard = {
  title: string;
  line: string;
  photos: string[];
  alt: string;
  icon: typeof Home;
};

const CARDS: MaterialCard[] = [
  {
    title: 'Double-layered thatched roof',
    line: 'Built in two layers for naturally cooler temperatures: a woven inner layer of coconut leaves topped with half a foot of thick grass thatch to insulate the hut from the Tamil sun.',
    photos: ['/roofoutside.jpeg', '/roofinside.jpeg'],
    alt: 'Double-layered coconut leaf and thick grass thatched roof',
    icon: Home,
  },
  {
    title: 'Compressed earth block walls',
    line: 'Built with unfired compressed stabilized earth blocks instead of kiln-fired bricks, these eco-friendly walls lower environmental impact while naturally regulating humidity and keeping interiors cool.',
    photos: ['/wall.jpeg'],
    alt: 'Compressed stabilized earth block wall with natural earthy texture',
    icon: BrickWall,
  },
  {
    title: 'Tree kazhi frame & wooden loft',
    line: 'Sturdy natural tree poles (kazhi) form the sweeping roof frame overhead, paired with warm solid wood flooring across the upper loft bed area.',
    photos: ['/kazhiframe.png', '/loft.jpeg'],
    alt: 'Natural tree kazhi roof frame and solid wood loft floor',
    icon: TreePine,
  },
  {
    title: 'Natural surroundings',
    line: 'Gardens grow right up to your door, with birdsong in place of traffic.',
    photos: ['/surrounding.jpeg'],
    alt: 'Lush green natural garden surroundings around the eco-friendly huts',
    icon: Palmtree,
  },
];

type MaterialCardItemProps = {
  card: MaterialCard;
  offset: number;
  onSelect: () => void;
};

function MaterialCardItem({ card, offset, onSelect }: MaterialCardItemProps) {
  const Icon = card.icon;
  const [photoIndex, setPhotoIndex] = useState(0);
  const isActive = offset === 0;
  const isSide = Math.abs(offset) === 1;
  const hasMultiplePhotos = card.photos.length > 1;

  useEffect(() => {
    if (!isActive || !hasMultiplePhotos) return;
    const timer = window.setTimeout(() => {
      setPhotoIndex((prev) => (prev + 1) % card.photos.length);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [isActive, hasMultiplePhotos, card.photos.length, photoIndex]);

  const handleClick = () => {
    if (!isActive) {
      onSelect();
      return;
    }
    if (hasMultiplePhotos) {
      setPhotoIndex((prev) => (prev + 1) % card.photos.length);
    }
  };

  const transformStyle = isActive
    ? 'translateX(0%) scale(1)'
    : isSide
      ? `translateX(${offset * 62}%) scale(0.84)`
      : 'translateX(0%) scale(0.72)';

  return (
    <article
      onClick={handleClick}
      aria-hidden={!isActive && !isSide}
      style={{ transform: transformStyle }}
      className={`absolute inset-y-0 left-1/2 -ml-[39%] flex w-[78%] max-w-[430px] select-none overflow-hidden rounded-3xl border transition-all duration-500 ease-out sm:-ml-[195px] sm:w-[390px] lg:-ml-[215px] lg:w-[430px] ${
        isActive
          ? 'z-30 border-brass-400/50 opacity-100 shadow-[0_28px_60px_-20px_rgba(16,35,27,0.55)]'
          : isSide
            ? 'z-20 cursor-pointer border-forest-800/15 opacity-90 shadow-[0_20px_45px_-25px_rgba(16,35,27,0.4)] hover:opacity-100'
            : 'pointer-events-none z-10 border-transparent opacity-0'
      } ${isActive && hasMultiplePhotos ? 'cursor-pointer' : ''}`}
    >
      {card.photos.length > 0 ? (
        card.photos.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt={card.alt}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              idx === photoIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-forest-800 via-forest-900 to-forest-800">
          <Icon className="h-24 w-24 text-brass-300/15" strokeWidth={1.1} />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/30 to-forest-900/10" />
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isActive ? 'bg-forest-900/10' : 'bg-forest-900/50'
        }`}
      />

      {isActive && hasMultiplePhotos && (
        <div className="absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full border border-sand-200/20 bg-forest-900/65 px-3 py-1.5 backdrop-blur-sm">
          <span className="text-[11px] font-medium tracking-wide text-sand-100">
            {photoIndex + 1}/{card.photos.length}
          </span>
          <div className="flex items-center gap-1">
            {card.photos.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPhotoIndex(idx);
                }}
                aria-label={`View photo ${idx + 1} of ${card.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === photoIndex ? 'w-4 bg-brass-400' : 'w-1.5 bg-sand-200/50 hover:bg-sand-200/80'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="relative flex h-full w-full flex-col justify-end p-5 sm:p-7">
        <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-brass-500 text-forest-900">
          <Icon className="h-5 w-5" strokeWidth={1.6} />
        </span>
        <h3 className="text-xl text-sand-50 sm:text-2xl">{card.title}</h3>
        <p className="mt-2 text-sm leading-[1.5] text-sand-200/90">{card.line}</p>
      </div>
    </article>
  );
}

export function AboutHuts() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goTo = (index: number) => {
    setActiveIndex((index + CARDS.length) % CARDS.length);
  };

  const getOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > CARDS.length / 2) diff -= CARDS.length;
    if (diff < -CARDS.length / 2) diff += CARDS.length;
    return diff;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (deltaX < -45) goTo(activeIndex + 1);
    if (deltaX > 45) goTo(activeIndex - 1);
  };

  return (
    <section id="about" className="scroll-mt-24 overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="eyebrow">The Huts</span>
          <h2 className="text-4xl sm:text-5xl">Built by hand. Rooted in Tamil tradition.</h2>
          <p className="max-w-[680px] text-base leading-[1.5] text-forest-700 sm:text-lg">
            Our eco-friendly huts are built the way Tamil villages have crafted sustainable homes for generations: a double-layered thatched roof, compressed earth block walls, and natural wooden frames, all shaped by hand with ancestral techniques. Nothing here is rushed or mass-made—every roof line and every doorway was crafted slowly as an eco-friendly house with respect for the land.
          </p>
        </div>

        <div className="mt-10 sm:mt-14">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative mx-auto h-[440px] w-full sm:h-[480px] lg:h-[510px]"
          >
            {CARDS.map((card, index) => (
              <MaterialCardItem
                key={card.title}
                card={card}
                offset={getOffset(index)}
                onSelect={() => setActiveIndex(index)}
              />
            ))}
          </div>

          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-800 text-brass-300 shadow-md transition hover:bg-brass-500 hover:text-forest-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-300"
              aria-label="Previous card"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
            </button>

            <div className="flex items-center justify-center gap-2">
              {CARDS.map((card, i) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'w-7 bg-brass-400' : 'w-1.5 bg-forest-800/20 hover:bg-forest-800/40'
                  }`}
                  aria-label={`Go to ${card.title}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-800 text-brass-300 shadow-md transition hover:bg-brass-500 hover:text-forest-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-300"
              aria-label="Next card"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-6 sm:mt-16">
          <p className="max-w-[680px] text-center text-lg leading-[1.6] text-forest-700 sm:text-xl">
            Step inside our eco-friendly huts and the air changes. It is cool, quiet and softly lit, with sunlight filtering through the thatch and natural tree-pole frames rising above you. Climb up to the wooden loft bed beneath its mosquito net, step out onto your private balcony, and let the rustle of leaves and birds replace the noise of the day. It feels less like a hotel room and more like an eco-friendly treehouse built from heritage.
          </p>
          <p className="text-center text-lg italic text-brass-700 sm:text-xl">
            Come for the huts. Stay for the stillness.
          </p>
        </div>
      </div>
    </section>
  );
}
