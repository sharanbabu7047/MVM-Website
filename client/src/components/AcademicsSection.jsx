import { ArrowRight, Check } from 'lucide-react';
import { assets, schoolConfig } from '../config/school';
import { BotanicalAccent, Container, Eyebrow, Reveal, RevealHeading, buttonClass } from './Primitives';

const LEARNING_FOCUS = [
  'Updated, CBSE-aligned curriculum',
  'Technology-driven teaching methods',
  'Personalised attention for every child',
  '21st-century skills',
  'Career guidance',
  'Experienced and trained teachers',
];

const CAMPUS_FACILITIES = [
  {
    title: 'Interactive smart classrooms',
    text: 'Technology that supports clear, engaging teaching.',
  },
  {
    title: 'Library & laboratories',
    text: 'Well-equipped spaces for reading, experiments and discovery.',
  },
  {
    title: 'Secure Campus',
    text: 'CCTV Surveillance is installed across key areas of the campus for safety and security.',
  },
  {
    title: 'School bus facility',
    text: 'A convenient way to travel to and from school.',
  },
];

export function AcademicsSection({ onApply }) {
  return (
    <section
      id="academics"
      className="relative overflow-hidden bg-gradient-to-b from-white to-mist-200 py-20 sm:py-24 lg:py-28"
      aria-labelledby="academics-title"
    >
      <BotanicalAccent variant="peepal" className="-right-6 -top-6 hidden w-48 text-leaf-500/25 lg:block" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal variant="fade">
              <Eyebrow className="text-saffron-700">Academics</Eyebrow>
            </Reveal>

            <RevealHeading id="academics-title" delay={100} className="mt-5 text-3xl font-semibold sm:text-4xl">
              Learning for Life
            </RevealHeading>

            <Reveal delay={250}>
              <p className="mt-6 max-w-lg text-justify text-ink-soft">
                A well-rounded curriculum that encourages curiosity, builds confidence and prepares children for a
                brighter future.
              </p>
            </Reveal>
          </div>

          <Reveal variant="scale" delay={150}>
            <img
              src={assets.microscope.src}
              alt={assets.microscope.alt}
              decoding="async"
              width={931}
              height={843}
              className="block aspect-[4/3] w-full rounded-3xl object-cover"
            />
          </Reveal>
        </div>

        <div className="mt-20 grid gap-12 border-t border-mist-200 pt-16 lg:mt-28 lg:grid-cols-[1fr_1.4fr] lg:gap-0 lg:pt-20">
          <Reveal className="lg:border-r lg:border-mist-200 lg:pr-16">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-700">Academic Year</p>
            <p className="mt-4 font-display text-4xl font-semibold text-forest-800 sm:text-5xl">
              {schoolConfig.academicYear}
            </p>
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="text-ink-soft">Classes</dt>
                <dd className="font-medium text-forest-800">{schoolConfig.classes}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Board</dt>
                <dd className="font-medium text-forest-800">{schoolConfig.board}</dd>
              </div>
            </dl>
            <button type="button" onClick={onApply} className={buttonClass('primary', 'mt-8')}>
              Apply Now
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </Reveal>

          <Reveal delay={150} className="lg:pl-16">
            <h3 className="text-2xl font-semibold text-saffron-700 sm:text-3xl">Our Learning Focus</h3>
            <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {LEARNING_FOCUS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink">
                  <Check className="mt-1 size-4 shrink-0 text-forest-700" strokeWidth={2.5} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-20 grid items-center gap-12 lg:mt-28 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="scale">
            <img
              src={assets.library.src}
              alt={assets.library.alt}
              decoding="async"
              width={964}
              height={486}
              className="block aspect-[4/3] w-full rounded-3xl object-cover object-[25%_center]"
            />
          </Reveal>

          <Reveal delay={150}>
            <Eyebrow className="text-saffron-700">Stress-free learning</Eyebrow>
            <h3 className="mt-5 text-3xl font-semibold sm:text-4xl">Calm minds learn better</h3>
            <p className="mt-6 max-w-lg text-justify text-ink-soft">
              A stress-free environment with Transcendental Meditation, Yoga and Pranayama as advocated by H.H.
              Maharishi Mahesh Yogi, alongside extra-curricular and co-curricular activities that let every child grow
              beyond the classroom.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 lg:mt-28">
          <Reveal>
            <Eyebrow className="text-saffron-700">Campus &amp; facilities</Eyebrow>
            <h3 className="mt-5 text-3xl font-semibold sm:text-4xl">Everything a modern learner needs</h3>
          </Reveal>

          <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPUS_FACILITIES.map((item, idx) => (
              <Reveal key={item.title} as="li" delay={idx * 100} className="border-t border-mist-300 py-6">
                <h4 className="font-display text-lg font-semibold">{item.title}</h4>
                <p className="mt-2 text-justify text-sm text-ink-soft">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
