import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, type Transition } from "motion/react";
import { modelChapter, onFloor } from "@/components/kit/modelPoseMedia";
import SectionStage from "@/components/kit/SectionStage";
import { holdHeroForMedia, useMediaHold } from "@/components/kit/mediaGate";
import { useWebildHold } from "@/components/kit/webildReady";

type HeroArchPosterModelProps = {
  modelSrc?: string;
  flight?: boolean;
  modelNode?: ReactNode;
  media?: "model" | "image";
  title?: string;
  script?: string;
  labelLeft?: string;
  labelRight?: string;
  marquee?: string[];
  imageSrc?: string;
  imageAlt?: string;
  cta?: { text: string; href: string };
  introDelay?: number;
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];
const EASE_RISE: [number, number, number, number] = [0.75, 0, 0.25, 1];
const EASE_DIVE: [number, number, number, number] = [0.6, 0, 0, 1];
const RISE_AT = 1.05;
const DIVE_AT = 1.8;
const INTRO_END = 2.7;

const archAt = (W: number, top: number, width: number) => {
  const side = (W - width) / 2;
  const r = width / 2;
  return `inset(${top}px ${side}px 0px ${side}px round ${r}px ${r}px 0px 0px)`;
};

const FlowerMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
    {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((deg) => (
      <line key={deg} x1="20" y1="4" x2="20" y2="36" stroke="currentColor" strokeWidth="1" transform={`rotate(${deg} 20 20)`} />
    ))}
  </svg>
);

const HeroArchPosterModel = ({
  modelSrc,
  flight = true,
  modelNode,
  media = "model",
  title = "Villa Solenne",
  script = "Sitges",
  labelLeft = "A place",
  labelRight = "to return to",
  marquee = ["By day", "By night"],
  imageSrc = "https://images.pexels.com/photos/35495060/pexels-photo-35495060.jpeg?auto=compress&cs=tinysrgb&w=1920",
  imageAlt = "",
  cta = { text: "Book a stay", href: "#contact" },
  introDelay = 0,
}: HeroArchPosterModelProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const opening = !reduce;
  const [done, setDone] = useState(!opening);
  const [risen, setRisen] = useState(!opening);
  const [dove, setDove] = useState(!opening);
  const [held, hold] = useMediaHold();
  useWebildHold(undefined, !done);
  useState(() => opening && holdHeroForMedia());
  useEffect(() => {
    if (!opening) return;
    const id = window.setTimeout(() => hold(() => setRisen(true)), (introDelay + RISE_AT) * 1000);
    return () => window.clearTimeout(id);
  }, [opening, introDelay, hold]);
  useEffect(() => {
    if (!risen) return;
    const id = window.setTimeout(() => setDove(true), (DIVE_AT - RISE_AT) * 1000);
    return () => window.clearTimeout(id);
  }, [risen]);
  const loading = held && !risen;
  const [geo] = useState(() => {
    const W = typeof window === "undefined" ? 1440 : window.innerWidth;
    const H = typeof window === "undefined" ? 900 : window.innerHeight;
    const wide = W >= 880;
    return { W, H, start: W * (wide ? 0.26 : 0.5), risen: W * (wide ? 0.34 : 0.64), gap: W * (wide ? 0.02 : 0.035) };
  });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 18 });
  const sy = useSpring(my, { stiffness: 180, damping: 18 });
  const words = title.split(/\s+/).filter(Boolean);
  const longest = Math.max(1, ...words.map((w) => w.length));
  const fit = { "--fit": `${150 / longest}vw`, "--fit-lg": `${60 / longest}vw` } as CSSProperties;
  const offsets = words.map((_, wi) => words.slice(0, wi).join("").length);
  const start = 0.4;
  const scriptDelay = start + words.join("").length * 0.025 + 0.3;
  const restDelay = scriptDelay + 0.2;
  const ticker = marquee.length ? marquee : [""];

  const { W, H } = geo;
  const top0 = H * 1.04;
  const top1 = H * 0.2;
  const topEnd = -H * 0.45;
  const wEnd = W * 1.6;
  const first = (pad: number) => archAt(W, top0 - pad, geo.start + pad * 2);
  const keys = (pad: number) => (dove ? archAt(W, topEnd - pad, wEnd + pad * 2) : risen ? archAt(W, top1 - pad, geo.risen + pad * 2) : first(pad));
  const archTransition: Transition = dove ? { duration: INTRO_END - DIVE_AT, ease: EASE_DIVE } : { duration: DIVE_AT - RISE_AT, ease: EASE_RISE };

  const pull = (e: MouseEvent<HTMLAnchorElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) * 0.3);
    my.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  const release = () => {
    mx.set(0);
    my.set(0);
  };

  const letters = (text: string, from: number, step: number) =>
    Array.from(text).map((ch, i) => (
      <motion.div
        key={i}
        className="inline-block whitespace-pre"
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.6, ease: EASE_OUT, delay: introDelay + from + i * step }}
      >
        {ch}
      </motion.div>
    ));

  return (
    <section ref={ref} aria-label="Hero" {...modelChapter(onFloor({}))} className="relative -mb-[50vw] flex w-full flex-col overflow-x-clip bg-deep pt-[7.5rem] pb-[calc(4rem+50vw)] text-deep-foreground lg:pt-[clamp(5rem,10vh,7rem)]">
      {!done && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: dove ? 0 : 1 }}
          transition={{ duration: 0.3, delay: 0.35 }}
          className="pointer-events-none fixed inset-0 z-[110] overflow-hidden bg-deep"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: dove ? 0 : 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="pointer-events-none absolute inset-0"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: introDelay + 0.1 }}
              className="absolute inset-[0.75rem] rounded-[1.25rem] border border-deep-foreground/10 lg:inset-[1rem]"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.05 }}
              transition={{ duration: 1, delay: introDelay + 0.5 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12 whitespace-nowrap font-[family-name:var(--font-script)] text-[38vw] leading-none normal-case"
            >
              {script}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: introDelay + 0.2 }}
              className="absolute left-1/2 top-[2rem] -ml-[1.375rem] size-[2.75rem] lg:top-[2.5rem]"
            >
              <FlowerMark className={`size-full ${loading ? "animate-[spin_6s_linear_infinite]" : ""}`} />
            </motion.div>
            <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center">
              {labelLeft && (
                <div className="absolute right-[calc(50%+clamp(8rem,16vw,15rem))] hidden overflow-hidden text-[length:var(--text-label)] uppercase tracking-[0.6em] lg:block">
                  {letters(labelLeft, 0.35, 0.04)}
                </div>
              )}
              <div className="relative flex flex-col items-center">
                <div style={fit} className="w-min text-center font-[family-name:var(--font-heading)] text-[length:min(clamp(1.625rem,4.4vw,4rem),var(--fit))] uppercase leading-[0.86] tracking-[-0.02em]">
                  {words.flatMap((word, wi) => [
                    <div key={wi} className="inline-block overflow-hidden whitespace-nowrap -mt-[0.3em] pt-[0.3em] pb-[0.04em] align-top">
                      {letters(word, 0.2 + wi * 0.12, 0.025)}
                    </div>,
                    wi < words.length - 1 ? " " : null,
                  ])}
                </div>
                {script && (
                  <motion.p
                    initial={{ clipPath: "inset(-30% 100% -30% 0%)" }}
                    animate={{ clipPath: "inset(-30% 0% -30% 0%)" }}
                    transition={{ duration: 0.8, ease: EASE_RISE, delay: introDelay + 0.55 }}
                    className="mt-[0.1em] self-end -rotate-6 whitespace-nowrap font-[family-name:var(--font-script)] text-[clamp(1.5rem,2.6vw,2.4rem)] leading-none normal-case"
                  >
                    {script}
                  </motion.p>
                )}
                <div className="absolute top-[calc(100%+clamp(2.5rem,8vh,5rem))] h-[clamp(5rem,14vh,8.5rem)] w-[2px] overflow-hidden bg-deep-foreground/20">
                  <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: loading ? ["0%", "100%", "-100%", "0%"] : "0%" }}
                    transition={loading ? { duration: 1.6, times: [0, 0.5, 0.5, 1], ease: EASE_RISE, repeat: Infinity } : { duration: 0.9, ease: EASE_RISE, delay: held ? 0 : introDelay + 0.3 }}
                    className="h-full w-full bg-deep-foreground"
                  />
                </div>
              </div>
              {labelRight && (
                <div className="absolute left-[calc(50%+clamp(8rem,16vw,15rem))] hidden overflow-hidden whitespace-nowrap text-[length:var(--text-label)] uppercase tracking-[0.6em] lg:block">
                  {letters(labelRight, 0.35, 0.04)}
                </div>
              )}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: introDelay + 0.6 }}
              className="absolute inset-x-0 bottom-[2rem] flex flex-col items-center gap-1 text-center text-[0.5625rem] font-semibold uppercase tracking-[0.18em] lg:bottom-[2.5rem]"
            >
              <p>{title}</p>
              <p className="opacity-70">{[labelLeft, labelRight].filter(Boolean).join(" ")}</p>
            </motion.div>
          </motion.div>
          <motion.div
            aria-hidden="true"
            initial={{ clipPath: first(geo.gap) }}
            animate={{ clipPath: keys(geo.gap) }}
            transition={archTransition}
            className="pointer-events-none absolute inset-0 bg-deep-foreground/20"
          />
          <motion.div
            aria-hidden="true"
            initial={{ clipPath: first(geo.gap - 1) }}
            animate={{ clipPath: keys(geo.gap - 1) }}
            transition={archTransition}
            onAnimationComplete={() => dove && setDone(true)}
            className="pointer-events-none absolute inset-0 bg-deep"
          />
        </motion.div>
      )}
      <div className="flex w-full items-center lg:min-h-[calc(100svh-clamp(5rem,10vh,7rem))]">
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[3rem] lg:flex-row lg:gap-[4vw]">
        <div key={dove ? "in" : "wait"} className={`flex w-full flex-col items-center text-center lg:w-1/2 ${dove ? "" : "invisible"}`}>
          <div className="flex items-center gap-[1.5rem]">
            {labelLeft && (
              <motion.p
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, ease: "easeOut", delay: start + 0.3 }}
                className="font-[family-name:var(--font-heading)] text-[length:clamp(1rem,4.5vw,1.375rem)] uppercase leading-none lg:text-[clamp(1rem,1.5vw,1.375rem)]"
              >
                {labelLeft}
              </motion.p>
            )}
            {labelRight && (
              <motion.p
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, ease: "easeOut", delay: start + 0.3 }}
                className="font-[family-name:var(--font-heading)] text-[length:clamp(1rem,4.5vw,1.375rem)] uppercase leading-none lg:text-[clamp(1rem,1.5vw,1.375rem)]"
              >
                {labelRight}
              </motion.p>
            )}
          </div>
          <div className="relative mt-[2rem] flex flex-col items-center">
            <h1 aria-label={title} style={fit} className="w-min text-center text-[length:min(25vw,var(--fit))] leading-[0.86] lg:text-[length:min(var(--text-display),var(--fit-lg))]">
              <div aria-hidden="true">
                {words.flatMap((word, wi) => [
                  <div key={wi} className="inline-block overflow-hidden whitespace-nowrap -mt-[0.3em] pt-[0.3em] pb-[0.04em] align-top">
                    {Array.from(word).map((ch, ci) => (
                      <motion.div
                        key={ci}
                        className="inline-block whitespace-pre"
                        initial={reduce ? false : { y: "120%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.7, ease: EASE_OUT, delay: start + (offsets[wi] + ci) * 0.025 }}
                      >
                        {ch}
                      </motion.div>
                    ))}
                  </div>,
                  wi < words.length - 1 ? " " : null,
                ])}
              </div>
            </h1>
            {script && (
              <motion.p
                aria-hidden="true"
                initial={reduce ? false : { clipPath: "inset(-20% 100% -20% 0%)" }}
                animate={{ clipPath: "inset(-20% 0% -20% 0%)" }}
                transition={{ duration: 0.9, ease: EASE_RISE, delay: scriptDelay }}
                className="pointer-events-none mt-[0.1em] self-end whitespace-nowrap font-[family-name:var(--font-script)] text-[length:12.5vw] leading-none normal-case -rotate-6 lg:text-[length:calc(var(--text-display)*0.4)]"
              >
                {script}
              </motion.p>
            )}
          </div>
          {marquee.length > 0 && (
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: restDelay }}
              className="mt-[clamp(1.5rem,4vh,2.5rem)] w-[min(100%,22rem)] overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_20%,black_80%,transparent)]"
            >
              <div className="flex w-max animate-[marquee-horizontal_32s_linear_infinite] motion-reduce:animate-none">
                {[0, 1].map((copy) => (
                  <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0">
                    {[...ticker, ...ticker, ...ticker].map((word, i) => (
                      <p key={i} className="shrink-0 px-[1rem] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-80">
                        {word} ·
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          {cta && (
            <motion.a
              href={cta.href}
              onMouseMove={pull}
              onMouseLeave={release}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: restDelay + 0.1 }}
              style={{ x: sx, y: sy }}
              className="group relative mt-[clamp(1.5rem,4vh,2.5rem)] flex size-[7rem] items-center justify-center rounded-full"
            >
              <svg viewBox="0 0 112 112" fill="none" className="absolute inset-0 size-full -rotate-90">
                <circle cx="56" cy="56" r="55" stroke="currentColor" strokeOpacity={0.35} strokeWidth={1} />
                <circle
                  cx="56"
                  cy="56"
                  r="55"
                  stroke="currentColor"
                  strokeWidth={1}
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  className="transition-[stroke-dashoffset] duration-[var(--dur-slow)] ease-[var(--ease-in-out)] group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]"
                />
              </svg>
              <p className="relative max-w-[5rem] text-center text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)]">{cta.text}</p>
            </motion.a>
          )}
        </div>
        <div
          aria-hidden="true"
          className="relative h-[24rem] w-full lg:h-[72vh] lg:max-h-[46rem] lg:w-1/2 [[data-model-form=long]_&]:h-[15rem] lg:[[data-model-form=long]_&]:h-[56vh]"
        >
          <div className="absolute inset-x-[8%] inset-y-0 rounded-t-full border border-deep-foreground/20 [[data-model-form=long]_&]:inset-x-0 [[data-model-form=long]_&]:rounded-t-[999px]" />
          <img src={imageSrc} alt={imageAlt} className="absolute left-[10%] top-[1.5%] h-[98.5%] w-[80%] rounded-t-full object-cover [[data-model-live]_&]:hidden [[data-model-flight]_&]:hidden [[data-model-wait]_&]:hidden" />
          <div data-model-anchor="" className="absolute inset-x-[14%] top-[12%] bottom-[8%] [[data-model-form=long]_&]:inset-x-[10%] [[data-model-form=long]_&]:top-[8%] [[data-model-form=long]_&]:bottom-[12%] lg:[[data-model-form=long]_&]:top-[1%] lg:[[data-model-form=long]_&]:bottom-[19%]" />
          <SectionStage stage={media !== "model" ? undefined : modelNode ? { model: modelNode } : modelSrc ? { src: modelSrc } : undefined} scope={ref} box flight={flight} />
        </div>
      </div>
      </div>
    </section>
  );
};

export default HeroArchPosterModel;
