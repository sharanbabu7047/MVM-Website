import { assets, schoolConfig } from '../config/school';
import { BotanicalAccent, ButtonLink, Container, Eyebrow, Reveal, RevealHeading } from './Primitives';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-white to-mist-200 py-20 sm:py-24 lg:py-28"
      aria-labelledby="about-title"
    >
      <BotanicalAccent variant="single" className="-right-8 -top-6 hidden w-60 text-leaf-500/25 lg:block" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal variant="fade">
              <Eyebrow className="text-saffron-700">About Us</Eyebrow>
            </Reveal>

            <RevealHeading id="about-title" delay={100} className="mt-5 text-3xl font-semibold sm:text-4xl">
              Our Approach
            </RevealHeading>

            <Reveal delay={250}>
              <p className="mt-6 max-w-lg text-justify text-ink-soft">
                The human mind has enormous potential, and it is the duty of educators to bring out the best in each
                child. Maharishi Vidya Mandir combines qualified teachers, an updated curriculum, technology-driven
                teaching methodologies and personalised attention to develop positive attitudes, problem-solving skills,
                effective communication and knowledge.
              </p>
            </Reveal>

            <Reveal delay={400} className="mt-8">
              <ButtonLink href="#academics" variant="outline" arrow>
                Know More
              </ButtonLink>
            </Reveal>
          </div>

          <Reveal variant="scale" delay={150}>
            <img
              src={assets.lab.src}
              alt={assets.lab.alt}
              decoding="async"
              width={874}
              height={566}
              className="block aspect-[4/3] w-full rounded-3xl object-cover"
            />
          </Reveal>
        </div>

        <div className="mt-20 grid gap-10 border-t border-mist-200 pt-16 lg:mt-28 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:pt-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-700">Our vision</p>
            <p className="mt-5 font-display text-3xl font-semibold leading-snug text-forest-800 sm:text-4xl">
              “{schoolConfig.motto}.”
            </p>
          </Reveal>

          <Reveal delay={150} className="space-y-5 text-justify text-ink-soft">
            <p>
              Maharishi Vidya Mandir schools have been passionately inspiring young minds since 1983, guided by this
              vision. Our school in {schoolConfig.branch} is managed by {schoolConfig.managedBy} and follows the{' '}
              {schoolConfig.board} curriculum.
            </p>
            <p>
              Our committed and highly qualified teaching staff, consistently updated curriculum, advanced
              technology-driven teaching methodologies and personalised attention ensure that every child receives the
              right blend of education, positive attitude, inspiration, problem-solving skills and effective
              communication skills to excel in life.
            </p>
            <p>
              Come to the Home of Knowledge — the ideal Gurukul — and be sure of your child’s success in a highly
              competitive education scenario.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
