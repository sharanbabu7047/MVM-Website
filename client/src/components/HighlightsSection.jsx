import {
  BookOpen,
  Flower2,
  GraduationCap,
  Lightbulb,
  MonitorPlay,
  Sprout,
  Trophy,
  UserCheck,
} from 'lucide-react';
import { BotanicalAccent, Container, Reveal, SectionDividerHeading } from './Primitives';

const HIGHLIGHT_ITEMS = [
  { title: 'Stress-free learning environment', icon: Sprout },
  { title: 'Transcendental Meditation, Yoga & Pranayama', icon: Flower2 },
  { title: '21st-century skills', icon: Lightbulb },
  { title: 'Personalised attention', icon: UserCheck },
  { title: 'Interactive smart classrooms', icon: MonitorPlay },
  { title: 'Well-equipped library & laboratories', icon: BookOpen },
  { title: 'Extra-curricular & co-curricular activities', icon: Trophy },
  { title: 'Experienced & trained teachers', icon: GraduationCap },
];

export function HighlightsSection() {
  return (
    <section
      id="highlights"
      className="relative overflow-hidden bg-gradient-to-b from-mist-200 to-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="highlights-title"
    >
      <BotanicalAccent variant="branch" className="-bottom-6 -left-8 hidden w-52 text-leaf-500/25 lg:block" />

      <Container className="relative">
        <Reveal>
          <SectionDividerHeading id="highlights-title">School Highlights</SectionDividerHeading>
        </Reveal>

        <div className="mt-10 lg:mt-12">
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {HIGHLIGHT_ITEMS.map(({ title, icon: Icon }, idx) => (
              <Reveal key={title} as="li" delay={(idx % 4) * 90}>
                <div className="flex h-full flex-col items-center gap-4 rounded-2xl border border-mist-200 bg-white/70 px-5 py-8 text-center transition-colors duration-200 hover:border-leaf-400 hover:bg-white">
                  <Icon className="size-8 text-forest-700" strokeWidth={1.4} aria-hidden="true" />
                  <span className="text-sm font-medium leading-snug text-forest-800 sm:text-[15px]">{title}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
