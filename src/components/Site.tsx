import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  decor,
  dishes,
  footer,
  hero,
  menu,
  newsletter,
  site,
  testimonialSection,
  testimonials,
} from '../data/content';

/* ------------------------------------------------------------------ */
/*  Parallax system                                                    */
/*                                                                     */
/*  The reference video has three clearly separated speed layers:       */
/*   • FAST  — big food bowls / plates rise through the view quickly   */
/*   • NORMAL — text floats very slightly (almost static)             */
/*   • SLOW  — small decor ingredients lag behind the scroll           */
/*                                                                     */
/*  Additionally, each individual decor element can have its own       */
/*  speed multiplier so they don't all move in lock-step (the video    */
/*  shows onions, lobsters, herbs all drifting at slightly different   */
/*  rates, some in opposite directions).                               */
/* ------------------------------------------------------------------ */

function useIsCompact() {
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1023px)').matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const onChange = (e: MediaQueryListEvent) => setCompact(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return compact;
}

function useSectionParallax() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const reduce = useReducedMotion();
  const compact = useIsCompact();

  // Fast layer (food bowls): large travel range → feels closer to camera
  const food = useTransform(scrollYProgress, [0, 1], compact ? [50, -50] : [120, -120]);
  // Normal layer (text): barely moves relative to scroll
  const text = useTransform(scrollYProgress, [0, 1], compact ? [14, -14] : [30, -30]);

  // Scroll-linked rotation for food bowls/plates — the reference video
  // shows plates spinning gently as the user scrolls.
  const foodRotate = useTransform(scrollYProgress, [0, 1], compact ? [-10, 28] : [-18, 50]);

  // Multiple decor speeds — the video clearly shows ingredients floating
  // at different rates; some slow, some very slow, some drifting upward
  const decorSlow = useTransform(scrollYProgress, [0, 1], compact ? [-10, 25] : [-20, 50]);
  const decorMed = useTransform(scrollYProgress, [0, 1], compact ? [-20, 40] : [-40, 80]);
  const decorFast = useTransform(scrollYProgress, [0, 1], compact ? [-30, 55] : [-60, 110]);
  // A reverse layer — some elements drift downward as you scroll
  const decorReverse = useTransform(scrollYProgress, [0, 1], compact ? [25, -20] : [50, -40]);

  return {
    ref,
    progress: scrollYProgress,
    reduceMotion: reduce,
    compact,
    food: reduce ? 0 : food,
    foodRotate: reduce ? 0 : foodRotate,
    text: reduce ? 0 : text,
    decorSlow: reduce ? 0 : decorSlow,
    decorMed: reduce ? 0 : decorMed,
    decorFast: reduce ? 0 : decorFast,
    decorReverse: reduce ? 0 : decorReverse,
  };
}

/* ------------------------------------------------------------------ */
/*  Decor image component                                              */
/* ------------------------------------------------------------------ */

function DecorImg({
  src,
  alt,
  className,
  y,
  progress,
  reduceMotion,
  compact,
  from,
}: {
  src: string;
  alt: string;
  className: string;
  y: MotionValue<number> | number;
  progress: MotionValue<number>;
  reduceMotion: boolean | null;
  compact: boolean;
  from: 'left' | 'right';
}) {
  // Come inside up to half-scroll (0.5), then go back outside after half-scroll.
  // Use a tighter horizontal travel on compact screens so decor stays inside the viewport.
  const outOffset = compact ? 36 : 180;
  const inOffset = compact ? 8 : 30;
  const x = useTransform(
    progress,
    [0, 0.5, 1],
    reduceMotion
      ? [0, 0, 0]
      : from === 'left'
        ? [-outOffset, inOffset, -outOffset]
        : [outOffset, -inOffset, outOffset],
  );

  return (
    <motion.img
      src={src}
      alt={alt}
      aria-hidden="true"
      style={{ x, y }}
      className={`pointer-events-none absolute z-0 object-contain ${className}`}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Nav                                                                */
/* ------------------------------------------------------------------ */

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-20 mx-auto w-full max-w-7xl px-6 pt-6 sm:pt-8 lg:px-10">
      <div className="flex items-center justify-between">
        <a href="#" className="inline-flex items-center">
          <img
            src={site.logo}
            alt={site.name}
            className="h-12 w-auto object-contain sm:h-14"
          />
        </a>
        <nav className="hidden items-center gap-9 text-[15px] font-medium text-neutral-800 md:flex">
          {site.nav.map((item) => (
            <a key={item.label} href={item.href} className="transition-colors hover:text-[#f04e23]">
              {item.label}
            </a>
          ))}
          <a
            href={site.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#f04e23] px-6 py-2 text-white shadow-md shadow-orange-500/20 transition-transform hover:scale-[1.03]"
          >
            {site.orderButton}
          </a>
        </nav>
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 text-neutral-900 md:hidden"
        >
          <span className="sr-only">Menu</span>
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="mt-4 flex flex-col gap-3 rounded-2xl bg-white/95 p-5 text-[15px] font-medium text-neutral-800 shadow-lg backdrop-blur-sm md:hidden">
          {site.nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-1 transition-colors hover:text-[#f04e23]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-block w-fit rounded-full bg-[#f04e23] px-6 py-2 text-white shadow-md shadow-orange-500/20 transition-transform hover:scale-[1.03]"
          >
            {site.orderButton}
          </a>
        </nav>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

function Hero() {
  const p = useSectionParallax();
  return (
    <section ref={p.ref} className="relative overflow-hidden">
      {/* Scattered decor — multiple items at varied positions & speeds like the reference */}
      <DecorImg src={decor.chilli} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="left-2 top-2 w-11 opacity-75 sm:w-16 lg:left-[2%] lg:top-[4%] lg:w-24 lg:opacity-90" />
      <DecorImg src={decor.mint} alt="" y={p.decorMed} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="right-2 top-4 w-11 opacity-75 sm:w-16 lg:right-[5%] lg:top-[8%] lg:w-24 lg:opacity-85" />
      <DecorImg src={decor.cinnamonAnise} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="bottom-[44%] left-2 w-10 opacity-70 sm:w-14 lg:bottom-[12%] lg:left-[38%] lg:w-20 lg:opacity-80" />
      <DecorImg src={decor.bellPepper} alt="" y={p.decorReverse} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="bottom-[4%] right-2 w-11 rotate-12 opacity-75 sm:w-16 lg:bottom-[6%] lg:right-[12%] lg:w-20 lg:opacity-80" />
      <DecorImg src={decor.blackPepper} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="bottom-[6%] left-2 w-10 opacity-70 sm:w-14 lg:bottom-auto lg:left-[12%] lg:top-[55%] lg:w-16 lg:opacity-75" />
      <DecorImg src={decor.scallions} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="right-2 top-[48%] w-10 -rotate-12 opacity-70 sm:w-14 lg:right-[18%] lg:top-[65%] lg:w-18 lg:opacity-75" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-10 lg:grid-cols-2 lg:px-10 lg:pt-14">
        <motion.div style={{ y: p.text }}>
          <h1 className="font-serif text-[44px] font-bold leading-[1.05] tracking-tight text-neutral-950 sm:text-[64px] lg:text-[80px]">
            {hero.line1}
            <br />
            {hero.line2}
          </h1>
          <p className="mt-5 text-lg font-bold text-neutral-900 sm:mt-7 sm:text-xl">{hero.bold}</p>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-neutral-500 sm:mt-4">
            {hero.paragraph}
          </p>
          <a
            href="#menu"
            className="mt-7 inline-block rounded-full bg-[#f04e23] px-8 py-3 text-[15px] font-semibold text-white shadow-lg shadow-orange-500/25 transition-transform hover:scale-[1.03] sm:mt-9 sm:px-9 sm:py-3.5"
          >
            {hero.button}
          </a>
        </motion.div>

        <motion.div style={{ y: p.food, rotate: p.foodRotate }} className="relative mx-auto w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[470px]">
          <img
            src={hero.bowlImage}
            alt={hero.bowlAlt}
            className="aspect-square w-full object-contain drop-shadow-[0_22px_30px_rgba(0,0,0,0.16)]"
          />
          {/* Small mint leaf attached to the plate so it travels with it */}
          <img
            src={decor.mint}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-2 -left-2 w-14 object-contain drop-shadow-lg sm:-bottom-4 sm:-left-6 sm:w-20"
          />
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Menu                                                               */
/* ------------------------------------------------------------------ */

function Menu() {
  const p = useSectionParallax();
  const [tab, setTab] = useState<(typeof menu.tabs)[number]['id']>('snacks');
  const shown = dishes.filter((d) => d.tab === tab);

  return (
    <section id="menu" ref={p.ref} className="relative overflow-hidden py-12 sm:py-14">
      {/* Rich scattered decor like the reference — ingredients everywhere */}
      <DecorImg src={decor.lobster} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="right-1 top-2 w-14 opacity-75 sm:w-20 lg:right-[4%] lg:top-[2%] lg:w-28 lg:opacity-85" />
      <DecorImg src={decor.chilli} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="bottom-[6%] left-1 w-12 opacity-75 sm:w-18 lg:bottom-[8%] lg:left-[3%] lg:w-24 lg:opacity-85" />
      <DecorImg src={decor.peas} alt="" y={p.decorMed} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="left-1 top-4 w-11 opacity-70 sm:w-16 lg:left-[14%] lg:top-[8%] lg:w-20 lg:opacity-80" />
      <DecorImg src={decor.shrimp} alt="" y={p.decorReverse} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="right-1 top-[44%] w-11 -rotate-12 opacity-70 sm:w-16 lg:right-[3%] lg:top-[45%] lg:w-20 lg:opacity-75" />
      <DecorImg src={decor.cloves} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="bottom-[22%] right-2 w-10 opacity-65 sm:w-14 lg:bottom-[18%] lg:right-[20%] lg:w-16 lg:opacity-70" />
      <DecorImg src={decor.cilantro} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="bottom-[28%] left-2 w-11 rotate-12 opacity-70 sm:w-14 lg:bottom-[15%] lg:left-[8%] lg:w-18 lg:opacity-75" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div style={{ y: p.text }} className="text-center">
          <h2 className="font-serif text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            {menu.heading}
          </h2>
          <p className="mt-4 text-[15px] text-neutral-500">{menu.subheading}</p>
          <div className="mt-8 flex items-center justify-center gap-6 text-[15px] font-semibold sm:gap-10">
            {menu.tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`border-b-2 pb-2 transition-colors ${
                  tab === t.id
                    ? 'border-[#f04e23] text-neutral-950'
                    : 'border-transparent text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </motion.div>

        {shown.length === 0 ? (
          <p className="mx-auto mt-16 max-w-md text-center text-[15px] leading-relaxed text-neutral-500">
            {menu.emptyTabNote}
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {shown.map((dish, i) => {
              // Staggered parallax: alternating cards rise faster
              const isStaggered = i % 2 === 1;
              return (
                <article key={dish.id} className="text-center">
                  <motion.div style={{ y: isStaggered ? p.food : p.text, rotate: p.foodRotate }}>
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="mx-auto aspect-square w-full max-w-[240px] object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.14)] sm:max-w-[280px]"
                    />
                  </motion.div>
                  <motion.div style={{ y: p.text }}>
                    <h3 className="mt-6 font-serif text-2xl font-bold text-neutral-950 sm:mt-7">{dish.name}</h3>
                    <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-neutral-500">
                      {dish.description}
                    </p>
                  </motion.div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Testimonials                                                       */
/* ------------------------------------------------------------------ */

function Testimonials() {
  const p = useSectionParallax();
  const avatarsRef = useRef<HTMLDivElement | null>(null);
  // 0 = avatars top hits bottom 30% of viewport (70% from top)
  // 1 = avatars top hits top 25% of viewport (25% from top)
  const { scrollYProgress: avatarsTrigger } = useScroll({
    target: avatarsRef,
    offset: ['start 0.8', 'start 0.25'],
  });
  const [avatarPhase, setAvatarPhase] = useState<'idle' | 'up' | 'reverse'>('idle');
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  useMotionValueEvent(avatarsTrigger, 'change', (latest) => {
    if (latest <= 0) {
      setAvatarPhase('idle');
    } else if (latest >= 1) {
      setAvatarPhase('reverse');
    } else {
      setAvatarPhase('up');
    }
  });

  return (
    <section ref={p.ref} className="relative overflow-hidden py-12 sm:py-14">
      {/* Scattered decor */}
      <DecorImg src={decor.cinnamonAnise} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="right-2 top-2 w-12 opacity-75 sm:w-18 lg:right-[4%] lg:top-[5%] lg:w-24 lg:opacity-85" />
      <DecorImg src={decor.bellPepper} alt="" y={p.decorMed} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="bottom-[46%] left-2 w-11 opacity-70 sm:w-16 lg:bottom-[10%] lg:left-[36%] lg:w-22 lg:opacity-80" />
      <DecorImg src={decor.mint} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="bottom-[4%] right-2 w-11 opacity-75 sm:w-16 lg:bottom-[12%] lg:right-[28%] lg:w-20 lg:opacity-80" />
      <DecorImg src={decor.spiceMix} alt="" y={p.decorReverse} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="bottom-[8%] left-2 w-10 opacity-70 sm:w-14 lg:bottom-auto lg:left-[5%] lg:top-[60%] lg:w-18 lg:opacity-75" />
      <DecorImg src={decor.blackPepper} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="left-2 top-4 w-10 opacity-65 sm:w-14 lg:left-[2%] lg:top-[10%] lg:w-16 lg:opacity-70" />
      <DecorImg src={decor.wholeSpices} alt="" y={p.decorMed} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="right-2 top-[48%] w-12 -rotate-12 opacity-70 sm:w-16 lg:right-[10%] lg:top-[70%] lg:w-22 lg:opacity-75" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-10">
        <motion.div style={{ y: p.food, rotate: p.foodRotate }} className="relative mx-auto w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[470px]">
          <img
            src={testimonialSection.bowlImage}
            alt={testimonialSection.bowlAlt}
            className="aspect-square w-full object-contain drop-shadow-[0_22px_30px_rgba(0,0,0,0.16)]"
          />
        </motion.div>

        <motion.div style={{ y: p.text }}>
          <h2 className="font-serif text-4xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-5xl lg:text-[56px]">
            {testimonialSection.heading}
          </h2>
          <p className="mt-4 text-[15px] text-neutral-500">{testimonialSection.subheading}</p>
          <blockquote className="mt-6 font-serif text-lg italic leading-relaxed text-neutral-700 sm:mt-8 sm:text-[19px]">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <p className="mt-5 text-sm font-semibold text-neutral-900">{current.name}</p>

          <div ref={avatarsRef} className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            {testimonials.map((t, i) => {
              const isVisible = avatarPhase === 'up';
              const targetY = p.reduceMotion ? 0 : isVisible ? 0 : 48;
              const targetOpacity = p.reduceMotion ? 1 : isVisible ? 1 : 0;
              const delay = p.reduceMotion
                ? 0
                : (isVisible ? i : testimonials.length - 1 - i) * 0.12;
              return (
                <motion.button
                  key={t.name}
                  type="button"
                  onClick={() => setActive(i)}
                  initial={p.reduceMotion ? false : { y: 48, opacity: 0 }}
                  animate={{ y: targetY, opacity: targetOpacity }}
                  transition={{ duration: 0.5, ease: 'easeOut', delay }}
                  aria-label={`Show review from ${t.name}`}
                  className={`overflow-hidden rounded-full ring-2 transition-[width,height] ${
                    i === active ? 'h-14 w-14 ring-[#f04e23] sm:h-16 sm:w-16' : 'h-10 w-10 ring-transparent sm:h-12 sm:w-12'
                  }`}
                >
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className={`h-full w-full object-cover ${i === active ? '' : 'grayscale'}`}
                  />
                </motion.button>
              );
            })}
            <button
              type="button"
              onClick={() => setActive((active + 1) % testimonials.length)}
              aria-label="Next review"
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-neutral-800 shadow-md transition-transform hover:scale-105 sm:ml-2 sm:h-11 sm:w-11"
            >
              &rarr;
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Newsletter                                                         */
/* ------------------------------------------------------------------ */

function Newsletter() {
  const p = useSectionParallax();
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <section id="newsletter" ref={p.ref} className="relative overflow-hidden py-12 sm:py-14">
      {/* Scattered decor */}
      <DecorImg src={decor.mint} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="left-2 top-2 w-12 opacity-75 sm:w-16 lg:left-[8%] lg:top-[6%] lg:w-24 lg:opacity-85" />
      <DecorImg src={decor.cinnamonAnise} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="right-2 top-2 w-11 opacity-70 sm:w-16 lg:right-[10%] lg:top-[3%] lg:w-20 lg:opacity-80" />
      <DecorImg src={decor.chilli} alt="" y={p.decorMed} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="bottom-3 right-2 w-12 opacity-75 sm:w-16 lg:bottom-[14%] lg:right-[6%] lg:w-24 lg:opacity-85" />
      <DecorImg src={decor.cilantro} alt="" y={p.decorReverse} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="bottom-3 left-2 w-10 rotate-12 opacity-70 sm:w-14 lg:bottom-[12%] lg:left-[15%] lg:w-18 lg:opacity-75" />
      <DecorImg src={decor.cloves} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="left" className="left-1 top-[48%] w-9 opacity-65 sm:w-12 lg:left-[3%] lg:top-[50%] lg:w-16 lg:opacity-70" />
      <DecorImg src={decor.scallions} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} compact={p.compact} from="right" className="right-1 top-[46%] w-10 -rotate-12 opacity-65 sm:w-14 lg:right-[20%] lg:top-[65%] lg:w-18 lg:opacity-75" />

      <motion.div style={{ y: p.text }} className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-serif text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
          {newsletter.heading}
        </h2>
        <p className="mt-4 text-[15px] text-neutral-500">{newsletter.subheading}</p>
        {done ? (
          <p className="mx-auto mt-10 max-w-md rounded-full bg-white px-8 py-4 text-[15px] font-medium text-neutral-800 shadow-md">
            {newsletter.thanks}
          </p>
        ) : (
          <form
            className="mx-auto mt-8 flex max-w-xl items-center rounded-full bg-white p-1.5 shadow-lg shadow-black/5 sm:mt-10"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setDone(true);
            }}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={newsletter.placeholder}
              className="min-w-0 flex-1 bg-transparent px-4 text-[15px] text-neutral-800 outline-none placeholder:text-neutral-400 sm:px-5"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#f04e23] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] sm:px-7 sm:py-3 sm:text-[15px]"
            >
              {newsletter.button}
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="mx-auto w-full max-w-7xl px-6 pb-16 pt-6 lg:px-10">
      <div className="grid grid-cols-1 gap-8 border-t border-neutral-200 pt-12 sm:grid-cols-3 sm:gap-10">
        <div>
          <a href="#" className="inline-block">
            <img
              src={site.logo}
              alt={site.name}
              className="h-14 w-auto object-contain"
            />
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-500">
            {site.tagline}
          </p>
        </div>

        <div id="contact">
          <h3 className="text-[15px] font-bold text-neutral-950">{footer.contact.heading}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-neutral-500">
            <li>
              <a
                href={`tel:${footer.contact.phone}`}
                className="transition-colors hover:text-[#f04e23]"
              >
                {footer.contact.phone}
              </a>
            </li>
            <li className="leading-relaxed">{footer.contact.address}</li>
          </ul>
        </div>

        <div>
          <h3 className="text-[15px] font-bold text-neutral-950">{footer.followUs.heading}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-neutral-500">
            {footer.followUs.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#f04e23]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Root                                                               */
/* ------------------------------------------------------------------ */

export default function Site() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <Menu />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
