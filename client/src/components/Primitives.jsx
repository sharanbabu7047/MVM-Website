import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { assets, schoolConfig } from '../config/school';

const BASE_BUTTON =
  'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold leading-none transition-colors duration-200 cursor-pointer';

const BUTTON_VARIANTS = {
  primary: 'bg-saffron-500 text-white hover:bg-saffron-600',
  outline: 'border border-forest-700 text-forest-800 hover:bg-forest-800 hover:text-white',
  light: 'bg-white text-forest-800 hover:bg-mist-100',
  outlineLight: 'border border-white/50 text-white hover:bg-white hover:text-forest-800',
};

export function buttonClass(variant = 'primary', extra = '') {
  return `${BASE_BUTTON} ${BUTTON_VARIANTS[variant]} ${extra}`.trim();
}

export const buttonGridClass =
  'grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3 max-sm:[&_:is(a,button)]:size-full max-sm:[&_:is(a,button)]:px-2 max-sm:[&_:is(a,button)]:text-center max-sm:[&_:is(a,button)]:text-[13px] max-sm:[&_:is(a,button)]:leading-tight max-sm:[&_svg]:hidden';

export function inputClass(hasError, compact = false) {
  const padding = compact ? 'px-3 py-2 text-base sm:px-4 sm:py-3 sm:text-[15px]' : 'px-4 py-3 text-[15px]';
  const border = hasError ? 'border-red-600' : 'border-mist-200 hover:border-mist-300';
  return `block w-full rounded-xl border bg-mist-50 ${padding} text-ink placeholder:text-ink-soft/60 transition-colors duration-200 focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/20 ${border}`;
}

export function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-[120rem] px-5 sm:px-8 lg:px-12 xl:px-16 ${className}`.trim()}>
      {children}
    </div>
  );
}

export function ButtonLink({ href, external, variant = 'primary', arrow, className = '', children }) {
  return (
    <a
      href={href}
      className={buttonClass(variant, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {arrow && (
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
      )}
    </a>
  );
}

export function Eyebrow({ children, light = false, className = '' }) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] ${
        light ? 'text-white/90' : 'text-forest-800'
      } ${className}`.trim()}
    >
      {children}
      <span className="hidden h-px w-10 bg-saffron-500 sm:block" aria-hidden="true" />
    </p>
  );
}

export function SectionDividerHeading({ children, id, className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-5 ${className}`.trim()}>
      <span className="h-px w-10 bg-saffron-500 sm:w-16" aria-hidden="true" />
      <h2 id={id} className="text-center font-display text-2xl font-semibold sm:text-3xl">
        {children}
      </h2>
      <span className="h-px w-10 bg-saffron-500 sm:w-16" aria-hidden="true" />
    </div>
  );
}

export function TreeWatermark({ className = '' }) {
  const maskUrl = `url(${assets.treeMark})`;
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute aspect-[888/870] bg-current ${className}`.trim()}
      style={{
        maskImage: maskUrl,
        WebkitMaskImage: maskUrl,
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  );
}

const LEAF_PATH = 'M0 0C10-12 32-12 42 0C32 12 10 12 0 0Z';
const SLIM_LEAF_PATH = 'M0 0C10-5 30-5 44 0C30 5 10 5 0 0Z';
const PEEPAL_PATH = 'M0 0C4-14 20-16 30-8C36-4 40-1 48 0C40 1 36 4 30 8C20 16 4 14 0 0Z';
const STEM_PROPS = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round' };

function Leaf({ d, x, y, rotate, scale = 1 }) {
  return <path d={d} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} />;
}

const BOTANICAL_MOTIFS = {
  single: {
    viewBox: '0 0 160 120',
    content: (
      <>
        {[
          [18, 98, -40, 2.4],
          [72, 112, -10, 1.8],
        ].map(([x, y, rotate, scale]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
            <path d={LEAF_PATH} />
            <path d="M3 0H38" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.1" />
          </g>
        ))}
      </>
    ),
  },
  branch: {
    viewBox: '0 0 170 140',
    content: (
      <g transform="translate(12 126) rotate(-8)">
        <path d="M0 0C25-28 60-52 112-70" {...STEM_PROPS} strokeWidth="2.4" />
        {[
          [16, -20, 0.7],
          [42, -40, 0.8],
          [70, -56, 0.75],
          [96, -66, 0.6],
        ].map(([x, y, scale]) => (
          <g key={x}>
            <Leaf d={LEAF_PATH} x={x} y={y} rotate={-85} scale={scale} />
            <Leaf d={LEAF_PATH} x={x} y={y} rotate={15} scale={scale} />
          </g>
        ))}
        <Leaf d={LEAF_PATH} x={112} y={-70} rotate={-30} scale={0.6} />
      </g>
    ),
  },
  peepal: {
    viewBox: '0 0 170 150',
    content: (
      <>
        <Leaf d={PEEPAL_PATH} x={28} y={52} rotate={-50} scale={1.5} />
        <Leaf d={PEEPAL_PATH} x={92} y={30} rotate={15} scale={1.3} />
        <Leaf d={PEEPAL_PATH} x={70} y={120} rotate={-5} scale={1.4} />
      </>
    ),
  },
  fan: {
    viewBox: '-60 -60 120 100',
    content: (
      <>
        <path d="M0 0L0 30" {...STEM_PROPS} strokeWidth="2.2" />
        {[-70, -35, 0, 35, 70].map((angle) => (
          <Leaf key={angle} d={SLIM_LEAF_PATH} x={0} y={0} rotate={angle - 90} scale={1.15} />
        ))}
      </>
    ),
  },
  vine: {
    viewBox: '0 0 240 120',
    content: (
      <>
        <path d="M0 60C40 30 80 90 120 60S200 30 240 60" {...STEM_PROPS} strokeWidth="2" />
        {[30, 90, 150, 210].map((x, idx) => (
          <Leaf
            key={x}
            d={LEAF_PATH}
            x={x}
            y={60 + (idx % 2 ? 12 : -12)}
            rotate={idx % 2 ? 70 : -70}
            scale={0.6}
          />
        ))}
      </>
    ),
  },
};

export function BotanicalAccent({ variant, className = '' }) {
  const { viewBox, content } = BOTANICAL_MOTIFS[variant];
  return (
    <svg
      viewBox={viewBox}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute ${className}`.trim()}
    >
      {content}
    </svg>
  );
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useInViewOnce() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (visible || !el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return [ref, visible];
}

const HIDDEN_REVEAL = {
  up: 'translate-y-5 opacity-0',
  scale: 'scale-[0.97] opacity-0',
  fade: 'opacity-0',
};

const DURATION_REVEAL = {
  up: 'duration-[900ms]',
  scale: 'duration-[1100ms]',
  fade: 'duration-[800ms]',
};

export function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children }) {
  const [ref, visible] = useInViewOnce();
  const [settled, setSettled] = useState(false);

  return (
    <Tag
      ref={ref}
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && e.propertyName === 'opacity') {
          setSettled(true);
        }
      }}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={`transition-[opacity,translate,scale] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        settled ? '' : 'will-change-[opacity,translate,scale]'
      } ${DURATION_REVEAL[variant]} ${
        visible ? 'translate-y-0 scale-100 opacity-100' : HIDDEN_REVEAL[variant]
      } ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}

export function RevealHeading({ id, level: Heading = 'h2', className = '', delay = 0, children }) {
  const [ref, visible] = useInViewOnce();
  return (
    <Heading ref={ref} id={id} className={className}>
      <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
        <span
          style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
          className={`block transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            visible ? 'translate-y-0' : 'translate-y-[110%]'
          }`}
        >
          {children}
        </span>
      </span>
    </Heading>
  );
}

export function AnimatedNumber({ to, from = 0, duration = 1800 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(() => (prefersReducedMotion() ? to : from));

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    let rafId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          setValue(Math.round(from + (to - from) * eased));
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [to, from, duration]);

  return (
    <span ref={ref} className="relative inline-block tabular-nums">
      <span className="invisible" aria-hidden="true">
        {to}
      </span>
      <span className="absolute left-0 top-0" aria-hidden="true">
        {value}
      </span>
      <span className="sr-only">{to}</span>
    </span>
  );
}

export function InfoBannerStrip({ items, className = '' }) {
  return (
    <dl
      className={`grid divide-y divide-mist-200 rounded-2xl border border-mist-200 bg-white shadow-[0_10px_30px_-12px_rgb(18_63_25/0.18)] lg:grid-cols-3 lg:divide-x lg:divide-y-0 ${className}`.trim()}
    >
      {items.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center gap-3 px-6 py-5 lg:px-5 lg:py-6 xl:gap-4 xl:px-8">
          <Icon className="size-7 shrink-0 text-forest-700" strokeWidth={1.5} aria-hidden="true" />
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-ink-soft">{label}</dt>
            <dd className="font-display text-base font-semibold text-forest-800">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

export function FormField({ id, label, error, required, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-forest-800">
        {label}
        {required && (
          <span className="ml-0.5 text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function SubmissionResult({ sent, errorMessage, mailtoHref, children }) {
  const headingRef = useRef(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const StatusIcon = sent ? CheckCircle2 : AlertTriangle;
  const linkClass = 'font-medium text-forest-700 underline underline-offset-2';

  return (
    <div className="py-4 text-center">
      <StatusIcon
        className={`mx-auto size-12 ${sent ? 'text-forest-700' : 'text-saffron-700'}`}
        strokeWidth={1.4}
        aria-hidden="true"
      />
      <h3 ref={headingRef} tabIndex={-1} className="mt-5 font-display text-2xl font-semibold">
        {sent ? 'Enquiry sent' : 'Your enquiry was not sent'}
      </h3>
      <p className="mx-auto mt-3 max-w-sm text-ink-soft">
        {sent
          ? 'Thank you. Your enquiry has been sent to the school.'
          : errorMessage || 'Something went wrong on the way. You can send the same details from your email app instead.'}
      </p>
      {!sent && (
        <>
          <a href={mailtoHref} className={buttonClass('primary', 'mt-6')}>
            Send from my email app
          </a>
          <p className="mx-auto mt-4 max-w-sm text-sm text-ink-soft">
            Or write to{' '}
            <a href={`mailto:${schoolConfig.email}`} className={linkClass}>
              {schoolConfig.email}
            </a>{' '}
            or call{' '}
            <a href={schoolConfig.phones[0].href} className={linkClass}>
              {schoolConfig.phones[0].display}
            </a>
            .
          </p>
        </>
      )}
      <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}
