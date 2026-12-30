"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import useOverPhoto from "@/components/kit/useOverPhoto";
import useMenuDialog from "@/components/kit/useMenuDialog";
import useScrollHide from "@/components/kit/useScrollHide";
import { heroHoldsForMedia, useMediaHold } from "@/components/kit/mediaGate";
import ButtonArrow from "@/components/buttons/ButtonArrow";

type NavItem = { name: string; href: string };

type NavbarSealCornerMediaProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  cta?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
  delay?: number;
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

const NavbarSealCornerMedia = ({
  brand = "Villa Solenne",
  logoSrc,
  navItems = [],
  cta = { text: "Book a stay", href: "#contact" },
  menuText = "Menu",
  closeText = "Close",
  delay = 2.2,
}: NavbarSealCornerMediaProps) => {
  const reduce = useReducedMotion();
  const logoRef = useRef<HTMLAnchorElement>(null);
  useOverPhoto(logoRef, !!logoSrc);
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(!delay);
  const [, hold] = useMediaHold();
  useEffect(() => {
    if (!delay) return;
    const id = window.setTimeout(() => (heroHoldsForMedia() ? hold(() => setShown(true)) : setShown(true)), delay * 1000);
    return () => window.clearTimeout(id);
  }, [delay, hold]);
  const hidden = useScrollHide() && !open;
  const slide = `transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${hidden ? "-translate-y-[calc(100%+3rem)]" : ""}`;
  const panelRef = useRef<HTMLDivElement>(null);
  const ringId = useId();
  const { scrollYProgress } = useScroll();
  const percent = useTransform(scrollYProgress, (v) => String(Math.round(v * 100)).padStart(2, "0"));
  useMenuDialog(open, panelRef, () => setOpen(false));
  const ring = `${brand} · ${brand} · `;

  return (
    <>
      {/* An uploaded logo keeps its own colours: outside the nav, which inverts against the page. One we drew is an inline svg in one colour: white on a picture, else it inverts like the nav. */}
      {logoSrc && (
        <motion.a
          ref={logoRef}
          href="#hero"
          aria-label={brand}
          initial={reduce || !delay ? false : { opacity: 0 }}
          animate={{ opacity: shown || reduce ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          className={`fixed left-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] z-50 mt-[0.5rem] flex h-[3.5rem] items-center text-foreground has-[svg]:text-white has-[svg]:mix-blend-difference has-[svg]:data-over-photo:mix-blend-normal has-[svg]:data-over-photo:[filter:drop-shadow(0_0_1px_rgb(0_0_0/0.5))_drop-shadow(0_0_0.5rem_rgb(0_0_0/0.45))] ${slide}`}
        >
          <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[2.25rem] w-auto max-w-[min(14rem,36vw,100vw_-_18rem)] object-contain" />
        </motion.a>
      )}
      <motion.nav
        aria-label="Main"
        initial={reduce || !delay ? false : { opacity: 0 }}
        animate={{ opacity: shown || reduce ? 1 : 0 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none fixed inset-0 z-50 text-white mix-blend-difference"
      >
        {!logoSrc && (
          <a href="#hero" aria-label={brand} className={`pointer-events-auto absolute left-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] block size-[4.5rem] ${slide}`}>
            <svg viewBox="0 0 100 100" fill="none" className="absolute inset-0 size-full animate-[spin_30s_linear_infinite] motion-reduce:animate-none">
              <defs>
                <path id={ringId} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
              </defs>
              <text fill="currentColor" className="text-[length:var(--text-label)] uppercase tracking-[0.3em]">
                <textPath href={`#${ringId}`} textLength="236">
                  {ring}
                </textPath>
              </text>
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1} className="absolute left-1/2 top-1/2 size-[1.25rem] -translate-x-1/2 -translate-y-1/2">
              {[0, 45, 90, 135].map((deg) => (
                <path key={deg} d="M12 1 V23" transform={`rotate(${deg} 12 12)`} />
              ))}
              <circle cx="12" cy="12" r="3.2" />
            </svg>
          </a>
        )}

        <div className={`pointer-events-auto absolute right-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] flex h-[4.5rem] items-center gap-[0.75rem] ${slide}`}>
          {navItems.length > 0 && (
            <ul className="mr-4 hidden items-center gap-6 xl:flex">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="whitespace-nowrap text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] transition-opacity duration-300 hover:opacity-65"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {cta && (
            <ButtonArrow
              href={cta.href}
              text={cta.text}
              variant="difference"
              className="h-[2.75rem] min-h-0 gap-2.5 pl-4 pr-2.5 tracking-[var(--label-tracking)] sm:gap-3 sm:pl-5"
            />
          )}
          {navItems.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((v) => !v)}
              className="flex size-[2.75rem] flex-col items-center justify-center gap-[0.3rem] rounded-full border border-current xl:hidden"
            >
              <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
              <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
            </button>
          )}
        </div>

        <div className="absolute left-[calc(var(--gutter)+2.25rem)] top-1/2 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[0.75rem] lg:flex">
          <div className="relative h-[8rem] w-px bg-current/25">
            <motion.div style={{ scaleY: scrollYProgress }} className="absolute inset-0 origin-top bg-current" />
          </div>
          <motion.p aria-hidden="true" className="text-[length:var(--text-label)] tabular-nums tracking-[0.1em]">{percent}</motion.p>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0% round 0 0 50vw 50vw)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0% round 0 0 0vw 0vw)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0% round 0 0 50vw 50vw)" }}
            transition={{ duration: 0.8, ease: [0.75, 0, 0.25, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-deep px-[var(--gutter)] pb-[var(--gutter)] pt-[clamp(1rem,3vh,1.75rem)] text-deep-foreground xl:hidden"
          >
            <div className="flex justify-end">
              <button type="button" onClick={() => setOpen(false)} aria-label={closeText} className="flex size-[2.75rem] items-center justify-center rounded-full border border-current">
                <div aria-hidden="true" className="relative size-[1rem]">
                  <div className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <div className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </div>
              </button>
            </div>
            <ul className="mt-[clamp(2rem,8vh,4rem)] flex flex-col items-center gap-[0.5rem] text-center">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 + i * 0.06 }}
                    className="block font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-[0.9] tracking-[-0.02em] [overflow-wrap:anywhere]"
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>
            {cta && (
              <div className="mt-auto flex justify-center pt-[2rem]">
                <ButtonArrow href={cta.href} text={cta.text} variant="secondary" onClick={() => setOpen(false)} className="w-full" />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarSealCornerMedia;
