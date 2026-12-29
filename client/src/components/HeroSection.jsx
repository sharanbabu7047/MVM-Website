import { useEffect, useState } from 'react';
import { BadgeCheck, CalendarDays, GraduationCap } from 'lucide-react';
import { assets, schoolConfig } from '../config/school';
import {
  AnimatedNumber,
  ButtonLink,
  Container,
  Eyebrow,
  InfoBannerStrip,
  Reveal,
  TreeWatermark,
  buttonGridClass,
} from './Primitives';

const [yearStart, yearEnd] = schoolConfig.academicYear.split('–').map((s) => Number(s.trim()));

const SUMMARY_ITEMS = [
  {
    icon: GraduationCap,
    label: 'Admissions',
    value: schoolConfig.classes,
  },
  {
    icon: CalendarDays,
    label: 'Academic Year',
    value: (
      <>
        <AnimatedNumber to={yearStart} /> – <AnimatedNumber to={yearEnd} />
      </>
    ),
  },
  {
    icon: BadgeCheck,
    label: 'Board',
    value: schoolConfig.board,
  },
];

const HERO_SLIDES = assets.heroSlides;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useSlideshow(length, intervalMs) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (length < 2 || prefersReducedMotion()) return undefined;
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % length), intervalMs);
    return () => clearInterval(timer);
  }, [length, intervalMs]);

  return index;
}

function SlideDeck({ index, decorative = false, delay = 0 }) {
  return (
    <div className="absolute inset-0 animate-fade-scale" style={{ animationDelay: `${delay}ms` }}>
      {HERO_SLIDES.map((slide, idx) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={decorative ? '' : slide.alt}
          width={964}
          height={486}
          aria-hidden={decorative || idx !== index ? true : undefined}
          fetchPriority={idx === 0 ? 'high' : undefined}
          style={{ objectPosition: slide.position }}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-[1400ms] ease-in-out will-change-[opacity] ${
            idx === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  );
}

const DESKTOP_MASK = {
  maskImage:
    'linear-gradient(to right, transparent 0%, black 38%), linear-gradient(to bottom, black 0%, black 90%, transparent 100%)',
  maskComposite: 'intersect',
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, black 38%), linear-gradient(to bottom, black 0%, black 90%, transparent 100%)',
  WebkitMaskComposite: 'source-in',
};

const MOBILE_MASK = {
  maskImage: 'linear-gradient(to bottom, transparent 0%, black 22%, black 85%, transparent 100%)',
  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 22%, black 85%, transparent 100%)',
};

const HERO_LINES = [
  { text: <>Nurturing Knowledge,</>, delay: 150 },
  { text: <>Character &amp;</>, delay: 290 },
  { text: <span className="text-saffron-500">Consciousness</span>, delay: 430 },
];

export function HeroSection() {
  const slideIndex = useSlideshow(HERO_SLIDES.length, 5000);

  return (
    <>
      <section id="home" className="relative overflow-hidden bg-gradient-to-br from-white via-mist-50 to-mist-100">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_78%_45%,var(--color-mist-200),transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-white via-white/80 to-transparent"
          aria-hidden="true"
        />
        <TreeWatermark className="-right-16 -top-16 w-64 text-leaf-500/[0.10] lg:w-80" />

        <div
          className="absolute bottom-14 right-0 top-0 hidden w-[62%] lg:block xl:aspect-[964/486] xl:w-auto xl:max-w-[66%]"
          style={DESKTOP_MASK}
          aria-hidden="true"
        >
          <SlideDeck index={slideIndex} decorative delay={150} />
        </div>

        <Container className="relative grid items-center pt-12 sm:pt-16 lg:min-h-[36rem] lg:grid-cols-2 lg:pb-28 lg:pt-16">
          <TreeWatermark className="-bottom-16 -left-16 hidden w-80 text-leaf-500/[0.12] sm:block lg:w-[26rem]" />

          <div>
            <div className="animate-fade-up">
              <Eyebrow>{schoolConfig.tagline}</Eyebrow>
            </div>

            <h1 className="mt-6 text-[2.5rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              {HERO_LINES.map(({ text, delay }, i) => (
                <span key={i} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                  <span className="block animate-reveal-line" style={{ animationDelay: `${delay}ms` }}>
                    {text}
                  </span>
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-md animate-fade-up text-justify text-lg text-ink-soft" style={{ animationDelay: '650ms' }}>
              A holistic education for the complete development of every child.
            </p>

            <div className={`mt-9 ${buttonGridClass} max-sm:grid-cols-[0.9fr_1.1fr]`}>
              <div className="animate-fade-up" style={{ animationDelay: '850ms' }}>
                <ButtonLink href="#admissions">Admissions Open</ButtonLink>
              </div>
              <div className="animate-fade-up" style={{ animationDelay: '980ms' }}>
                <ButtonLink
                  href="#about"
                  variant="outline"
                  arrow
                  className="max-sm:gap-1 max-sm:[&_svg]:!block max-sm:[&_svg]:size-3.5 max-sm:[&_svg]:shrink-0"
                >
                  Explore Our School
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>

        <div className="relative -mt-2 aspect-[5/4] w-full md:aspect-[2/1] lg:hidden" style={MOBILE_MASK}>
          <SlideDeck index={slideIndex} delay={300} />
        </div>
      </section>

      <div className="relative z-10 -mt-12 lg:-mt-14">
        <Container>
          <Reveal delay={900}>
            <InfoBannerStrip items={SUMMARY_ITEMS} />
          </Reveal>
        </Container>
      </div>
    </>
  );
}
