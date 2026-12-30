"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Check, ChevronDown, Globe } from "lucide-react";
import useOverPhoto from "@/components/kit/useOverPhoto";
import useMenuDialog from "@/components/kit/useMenuDialog";
import useScrollHide from "@/components/kit/useScrollHide";
import { heroHoldsForMedia, useMediaHold } from "@/components/kit/mediaGate";
import ButtonArrow from "@/components/buttons/ButtonArrow";
import type { LanguageCode, LanguageMeta } from "@/i18n/translations";

type NavItem = { name: string; href: string };

type LanguageSwitcherConfig = {
  languages: LanguageMeta[];
  activeLanguage: LanguageCode;
  onSelect: (code: LanguageCode) => void;
  ariaLabel: string;
};

type NavbarSealCornerMediaProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  cta?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
  delay?: number;
  languageSwitcher?: LanguageSwitcherConfig;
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
  languageSwitcher,
}: NavbarSealCornerMediaProps) => {
  const reduce = useReducedMotion();
  const logoRef = useRef<HTMLAnchorElement>(null);
  const langButtonRef = useRef<HTMLButtonElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);
  useOverPhoto(logoRef, !!logoSrc);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number } | null>(null);
  const [shown, setShown] = useState(!delay);
  const [, hold] = useMediaHold();
  useEffect(() => {
    if (!delay) return;
    const id = window.setTimeout(() => (heroHoldsForMedia() ? hold(() => setShown(true)) : setShown(true)), delay * 1000);
    return () => window.clearTimeout(id);
  }, [delay, hold]);
  const hidden = useScrollHide() && !open && !langOpen;
  const slide = `transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${hidden ? "-translate-y-[calc(100%+3rem)]" : ""}`;
  const panelRef = useRef<HTMLDivElement>(null);
  const ringId = useId();
  const langMenuId = useId();
  const { scrollYProgress } = useScroll();
  const percent = useTransform(scrollYProgress, (v) => String(Math.round(v * 100)).padStart(2, "0"));
  useMenuDialog(open, panelRef, () => setOpen(false));
  const ring = `${brand} · ${brand} · `;

  const activeMeta = languageSwitcher?.languages.find((l) => l.code === languageSwitcher.activeLanguage) ?? languageSwitcher?.languages[0];

  const updateMenuPosition = useCallback(() => {
    const btn = langButtonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const menuWidth = 220;
    const margin = 12;
    const isRtl = document.documentElement.dir === "rtl";
    const preferredLeft = isRtl ? rect.left : rect.right - menuWidth;
    const clampedLeft = Math.max(margin, Math.min(window.innerWidth - menuWidth - margin, preferredLeft));
    setMenuPos({ top: rect.bottom + 10, left: clampedLeft });
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    updateMenuPosition();
    const onResize = () => updateMenuPosition();
    const onScroll = () => setLangOpen(false);
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (langMenuRef.current?.contains(target) || langButtonRef.current?.contains(target)) return;
      setLangOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        langButtonRef.current?.focus();
      }
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [langOpen, updateMenuPosition]);

  const handleSelectLanguage = (code: LanguageCode) => {
    languageSwitcher?.onSelect(code);
    setLangOpen(false);
  };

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
          className={`fixed start-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] z-50 mt-[0.5rem] flex h-[3.5rem] items-center text-foreground has-[svg]:text-white has-[svg]:mix-blend-difference has-[svg]:data-over-photo:mix-blend-normal has-[svg]:data-over-photo:[filter:drop-shadow(0_0_1px_rgb(0_0_0/0.5))_drop-shadow(0_0_0.5rem_rgb(0_0_0/0.45))] ${slide}`}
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
          <a href="#hero" aria-label={brand} className={`pointer-events-auto absolute start-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] block size-[4.5rem] ${slide}`}>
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

        <div className={`pointer-events-auto absolute end-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] flex h-[4.5rem] items-center gap-[0.5rem] sm:gap-[0.75rem] ${slide}`}>
          {navItems.length > 0 && (
            <ul className="me-3 hidden items-center gap-5 xl:flex">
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

          {languageSwitcher && activeMeta && (
            <button
              ref={langButtonRef}
              type="button"
              aria-haspopup="menu"
              aria-expanded={langOpen}
              aria-controls={langMenuId}
              aria-label={`${languageSwitcher.ariaLabel}: ${activeMeta.nativeName}`}
              onClick={() => setLangOpen((v) => !v)}
              className="flex h-[2.75rem] cursor-pointer items-center gap-1.5 rounded-full border border-current px-3.5 text-[length:var(--text-label)] font-semibold tracking-[0.12em] transition-opacity duration-300 hover:opacity-75 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              <Globe className="size-3.5 shrink-0" aria-hidden="true" />
              <span dir="ltr" className="uppercase">{activeMeta.shortLabel}</span>
              <ChevronDown
                className={`size-3.5 shrink-0 transition-transform duration-300 ${langOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
          )}

          {cta && (
            <ButtonArrow
              href={cta.href}
              text={cta.text}
              variant="difference"
              className="hidden h-[2.75rem] min-h-0 gap-2.5 ps-4 pe-2.5 tracking-[var(--label-tracking)] sm:inline-flex sm:gap-3 sm:ps-5"
            />
          )}
          {navItems.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => {
                setLangOpen(false);
                setOpen((v) => !v);
              }}
              className="flex size-[2.75rem] flex-col items-center justify-center gap-[0.3rem] rounded-full border border-current xl:hidden"
            >
              <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
              <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
            </button>
          )}
        </div>

        <div className="absolute start-[calc(var(--gutter)+2.25rem)] top-1/2 hidden -translate-y-1/2 flex-col items-center gap-[0.75rem] lg:flex ltr:-translate-x-1/2 rtl:translate-x-1/2">
          <div className="relative h-[8rem] w-px bg-current/25">
            <motion.div style={{ scaleY: scrollYProgress }} className="absolute inset-0 origin-top bg-current" />
          </div>
          <motion.p aria-hidden="true" className="text-[length:var(--text-label)] tabular-nums tracking-[0.1em]">{percent}</motion.p>
        </div>
      </motion.nav>

      {/* Rendered outside the mix-blend-difference nav so dropdown colors remain solid and legible on every section */}
      <AnimatePresence>
        {languageSwitcher && langOpen && menuPos && (
          <motion.div
            ref={langMenuRef}
            id={langMenuId}
            role="menu"
            aria-label={languageSwitcher.ariaLabel}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            style={{ top: menuPos.top, left: menuPos.left }}
            className="fixed z-[65] w-[13.75rem] overflow-hidden rounded-2xl border border-deep-foreground/20 bg-deep p-1.5 text-deep-foreground shadow-2xl"
          >
            {languageSwitcher.languages.map((lang) => {
              const selected = lang.code === languageSwitcher.activeLanguage;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  dir={lang.dir}
                  onClick={() => handleSelectLanguage(lang.code)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-start text-[length:var(--text-small)] font-medium transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-offset-[-2px] focus-visible:outline-accent ${
                    selected
                      ? "bg-secondary text-secondary-foreground"
                      : "text-deep-foreground hover:bg-deep-foreground/12"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      dir="ltr"
                      className={`inline-flex w-7 shrink-0 justify-center text-[length:var(--text-label)] font-semibold uppercase tracking-[0.08em] ${
                        selected ? "text-secondary-foreground/80" : "text-deep-foreground/60"
                      }`}
                    >
                      {lang.shortLabel}
                    </span>
                    <span className="truncate">{lang.nativeName}</span>
                  </span>
                  {selected && <Check className="size-4 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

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
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-deep px-[var(--gutter)] pb-[var(--gutter)] pt-[clamp(1rem,3vh,1.75rem)] text-deep-foreground xl:hidden"
          >
            <div className="flex justify-end">
              <button type="button" onClick={() => setOpen(false)} aria-label={closeText} className="flex size-[2.75rem] items-center justify-center rounded-full border border-current">
                <div aria-hidden="true" className="relative size-[1rem]">
                  <div className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <div className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </div>
              </button>
            </div>
            <ul className="mt-[clamp(1.5rem,6vh,3.5rem)] flex flex-col items-center gap-[0.5rem] text-center">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 + i * 0.06 }}
                    className="block font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-[1.02] tracking-[-0.02em] [overflow-wrap:anywhere] rtl:leading-[1.35] rtl:tracking-normal rtl:normal-case"
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>
            {languageSwitcher && (
              <div className="mt-[clamp(1.5rem,4vh,2.5rem)] flex flex-col items-center gap-3">
                <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-70">
                  {languageSwitcher.ariaLabel}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {languageSwitcher.languages.map((lang) => {
                    const selected = lang.code === languageSwitcher.activeLanguage;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        dir={lang.dir}
                        onClick={() => {
                          languageSwitcher.onSelect(lang.code);
                          setOpen(false);
                        }}
                        className={`cursor-pointer rounded-full border px-3.5 py-2 text-[length:var(--text-small)] font-medium transition-colors duration-200 ${
                          selected
                            ? "border-secondary bg-secondary text-secondary-foreground"
                            : "border-deep-foreground/30 text-deep-foreground hover:border-deep-foreground"
                        }`}
                      >
                        {lang.nativeName}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {cta && (
              <div className="mt-auto flex justify-center pt-[1.5rem]">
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
