import { useRef, useState } from 'react';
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

function useSectionParallax() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const reduce = useReducedMotion();

  // Fast layer (food bowls): large travel range → feels closer to camera
  const food = useTransform(scrollYProgress, [0, 1], [120, -120]);
  // Normal layer (text): barely moves relative to scroll
  const text = useTransform(scrollYProgress, [0, 1], [30, -30]);

  // Scroll-linked rotation for food bowls/plates — the reference video
  // shows plates spinning gently as the user scrolls.
  const foodRotate = useTransform(scrollYProgress, [0, 1], [-18, 50]);

  // Multiple decor speeds — the video clearly shows ingredients floating
  // at different rates; some slow, some very slow, some drifting upward
  const decorSlow = useTransform(scrollYProgress, [0, 1], [-20, 50]);
  const decorMed = useTransform(scrollYProgress, [0, 1], [-40, 80]);
  const decorFast = useTransform(scrollYProgress, [0, 1], [-60, 110]);
  // A reverse layer — some elements drift downward as you scroll
  const decorReverse = useTransform(scrollYProgress, [0, 1], [50, -40]);

  return {
    ref,
    progress: scrollYProgress,
    reduceMotion: reduce,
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
  from,
}: {
  src: string;
  alt: string;
  className: string;
  y: MotionValue<number> | number;
  progress: MotionValue<number>;
  reduceMotion: boolean | null;
  from: 'left' | 'right';
}) {
  // Come inside up to half-scroll (0.5), then go back outside after half-scroll.
  const x = useTransform(
    progress,
    [0, 0.5, 1],
    reduceMotion
      ? [0, 0, 0]
      : from === 'left'
        ? [-180, 30, -180]
        : [180, -30, 180],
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
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-8 lg:px-10">
      <a href="#" className="font-serif text-4xl font-bold tracking-tight text-neutral-950">
        {site.name}
      </a>
      <nav className="hidden items-center gap-9 text-[15px] font-medium text-neutral-800 md:flex">
        {site.nav.map((item) => (
          <a key={item} href="#menu" className="transition-colors hover:text-[#f04e23]">
            {item}
          </a>
        ))}
        <a
          href="#newsletter"
          className="rounded-full border-2 border-[#f04e23] px-6 py-2 text-neutral-950 transition-colors hover:bg-[#f04e23] hover:text-white"
        >
          Login
        </a>
      </nav>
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
      <DecorImg src={decor.chilli} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="left-[2%] top-[4%] hidden w-24 opacity-90 lg:block" />
      <DecorImg src={decor.mint} alt="" y={p.decorMed} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="right-[5%] top-[8%] hidden w-24 opacity-85 lg:block" />
      <DecorImg src={decor.cinnamonAnise} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="bottom-[12%] left-[38%] hidden w-20 opacity-80 lg:block" />
      <DecorImg src={decor.bellPepper} alt="" y={p.decorReverse} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="bottom-[6%] right-[12%] hidden w-20 rotate-12 opacity-80 lg:block" />
      <DecorImg src={decor.blackPepper} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="left-[12%] top-[55%] hidden w-16 opacity-75 lg:block" />
      <DecorImg src={decor.scallions} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="right-[18%] top-[65%] hidden w-18 -rotate-12 opacity-75 lg:block" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-10 lg:grid-cols-2 lg:px-10 lg:pt-14">
        <motion.div style={{ y: p.text }}>
          <h1 className="font-serif text-[64px] font-bold leading-[1.05] tracking-tight text-neutral-950 lg:text-[80px]">
            {hero.line1}
            <br />
            {hero.line2}
          </h1>
          <p className="mt-7 text-xl font-bold text-neutral-900">{hero.bold}</p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-neutral-500">
            {hero.paragraph}
          </p>
          <a
            href="#menu"
            className="mt-9 inline-block rounded-full bg-[#f04e23] px-9 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-orange-500/25 transition-transform hover:scale-[1.03]"
          >
            {hero.button}
          </a>
        </motion.div>

        <motion.div style={{ y: p.food, rotate: p.foodRotate }} className="relative mx-auto w-full max-w-[470px]">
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
            className="absolute -bottom-4 -left-6 w-20 object-contain drop-shadow-lg"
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
  const [tab, setTab] = useState<(typeof menu.tabs)[number]['id']>('main');
  const shown = dishes.filter((d) => d.tab === tab);

  return (
    <section id="menu" ref={p.ref} className="relative overflow-hidden py-14">
      {/* Rich scattered decor like the reference — ingredients everywhere */}
      <DecorImg src={decor.lobster} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="right-[4%] top-[2%] hidden w-28 opacity-85 lg:block" />
      <DecorImg src={decor.chilli} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="bottom-[8%] left-[3%] hidden w-24 opacity-85 lg:block" />
      <DecorImg src={decor.peas} alt="" y={p.decorMed} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="left-[14%] top-[8%] hidden w-20 opacity-80 lg:block" />
      <DecorImg src={decor.shrimp} alt="" y={p.decorReverse} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="right-[3%] top-[45%] hidden w-20 -rotate-12 opacity-75 lg:block" />
      <DecorImg src={decor.cloves} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="bottom-[18%] right-[20%] hidden w-16 opacity-70 lg:block" />
      <DecorImg src={decor.cilantro} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="bottom-[15%] left-[8%] hidden w-18 rotate-12 opacity-75 lg:block" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div style={{ y: p.text }} className="text-center">
          <h2 className="font-serif text-5xl font-bold tracking-tight text-neutral-950 lg:text-6xl">
            {menu.heading}
          </h2>
          <p className="mt-4 text-[15px] text-neutral-500">{menu.subheading}</p>
          <div className="mt-8 flex items-center justify-center gap-10 text-[15px] font-semibold">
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
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((dish, i) => {
              // Staggered parallax: middle card rises faster (like the reference)
              const isCenter = shown.length >= 3 && i === 1;
              return (
                <article key={dish.id} className="text-center">
                  <motion.div style={{ y: isCenter ? p.food : p.text, rotate: p.foodRotate }}>
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className={`mx-auto aspect-square w-full object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.14)] ${
                        isCenter ? 'max-w-[320px]' : 'max-w-[300px]'
                      }`}
                    />
                  </motion.div>
                  <motion.div style={{ y: p.text }}>
                    <h3 className="mt-7 font-serif text-2xl font-bold text-neutral-950">{dish.name}</h3>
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
    <section ref={p.ref} className="relative overflow-hidden py-14">
      {/* Scattered decor */}
      <DecorImg src={decor.cinnamonAnise} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="right-[4%] top-[5%] hidden w-24 opacity-85 lg:block" />
      <DecorImg src={decor.bellPepper} alt="" y={p.decorMed} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="bottom-[10%] left-[36%] hidden w-22 opacity-80 lg:block" />
      <DecorImg src={decor.mint} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="bottom-[12%] right-[28%] hidden w-20 opacity-80 lg:block" />
      <DecorImg src={decor.spiceMix} alt="" y={p.decorReverse} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="left-[5%] top-[60%] hidden w-18 opacity-75 lg:block" />
      <DecorImg src={decor.blackPepper} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="left-[2%] top-[10%] hidden w-16 opacity-70 lg:block" />
      <DecorImg src={decor.wholeSpices} alt="" y={p.decorMed} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="right-[10%] top-[70%] hidden w-22 -rotate-12 opacity-75 lg:block" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div style={{ y: p.food, rotate: p.foodRotate }} className="relative mx-auto w-full max-w-[470px]">
          <img
            src={testimonialSection.bowlImage}
            alt={testimonialSection.bowlAlt}
            className="aspect-square w-full object-contain drop-shadow-[0_22px_30px_rgba(0,0,0,0.16)]"
          />
        </motion.div>

        <motion.div style={{ y: p.text }}>
          <h2 className="font-serif text-5xl font-bold leading-tight tracking-tight text-neutral-950 lg:text-[56px]">
            {testimonialSection.heading}
          </h2>
          <p className="mt-4 text-[15px] text-neutral-500">{testimonialSection.subheading}</p>
          <blockquote className="mt-8 font-serif text-[19px] italic leading-relaxed text-neutral-700">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <p className="mt-5 text-sm font-semibold text-neutral-900">{current.name}</p>

          <div ref={avatarsRef} className="mt-8 flex items-center gap-4">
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
                    i === active ? 'h-16 w-16 ring-[#f04e23]' : 'h-12 w-12 ring-transparent'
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
              className="ml-2 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl text-neutral-800 shadow-md transition-transform hover:scale-105"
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
    <section id="newsletter" ref={p.ref} className="relative overflow-hidden py-14">
      {/* Scattered decor */}
      <DecorImg src={decor.mint} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="left-[8%] top-[6%] hidden w-24 opacity-85 lg:block" />
      <DecorImg src={decor.cinnamonAnise} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="right-[10%] top-[3%] hidden w-20 opacity-80 lg:block" />
      <DecorImg src={decor.chilli} alt="" y={p.decorMed} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="bottom-[14%] right-[6%] hidden w-24 opacity-85 lg:block" />
      <DecorImg src={decor.cilantro} alt="" y={p.decorReverse} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="bottom-[12%] left-[15%] hidden w-18 rotate-12 opacity-75 lg:block" />
      <DecorImg src={decor.cloves} alt="" y={p.decorFast} progress={p.progress} reduceMotion={p.reduceMotion} from="left" className="left-[3%] top-[50%] hidden w-16 opacity-70 lg:block" />
      <DecorImg src={decor.scallions} alt="" y={p.decorSlow} progress={p.progress} reduceMotion={p.reduceMotion} from="right" className="right-[20%] top-[65%] hidden w-18 -rotate-12 opacity-75 lg:block" />

      <motion.div style={{ y: p.text }} className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-serif text-5xl font-bold tracking-tight text-neutral-950 lg:text-6xl">
          {newsletter.heading}
        </h2>
        <p className="mt-4 text-[15px] text-neutral-500">{newsletter.subheading}</p>
        {done ? (
          <p className="mx-auto mt-10 max-w-md rounded-full bg-white px-8 py-4 text-[15px] font-medium text-neutral-800 shadow-md">
            {newsletter.thanks}
          </p>
        ) : (
          <form
            className="mx-auto mt-10 flex max-w-xl items-center rounded-full bg-white p-1.5 shadow-lg shadow-black/5"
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
              className="w-full bg-transparent px-5 text-[15px] text-neutral-800 outline-none placeholder:text-neutral-400"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#f04e23] px-7 py-3 text-[15px] font-semibold text-white transition-transform hover:scale-[1.03]"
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
      <div className="grid grid-cols-1 gap-10 border-t border-neutral-200 pt-12 sm:grid-cols-3">
        <div>
          <p className="font-serif text-3xl font-bold text-neutral-950">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-500">
            Life is so endlessly delicious.
          </p>
        </div>
        {footer.columns.map((col) => (
          <div key={col.heading}>
            <h3 className="text-[15px] font-bold text-neutral-950">{col.heading}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-500">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="transition-colors hover:text-[#f04e23]">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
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
