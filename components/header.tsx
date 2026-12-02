"use client";

import { LetterRoll } from "@/components/letter-roll";
import { nav, studio } from "@/lib/aurek";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const update = () => {
      const zones = document.querySelectorAll<HTMLElement>("[data-nav='light']");
      const over = [...zones].some((zone) => {
        const box = zone.getBoundingClientRect();
        return box.top < 72 && box.bottom > 24;
      });
      setOnDark(over);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    document.querySelector<HTMLElement>("#mobile-nav a")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function closeMenu() {
    document.body.style.overflow = "";
    setOpen(false);
  }

  const bar = onDark || open ? "bg-white text-ink" : "bg-ink text-white";
  const chip = onDark || open ? "bg-ink text-white" : "bg-white text-ink";
  const linkTone = onDark || open ? "text-ink/75 hover:text-ink" : "text-white/75 hover:text-white";

  return (
    <>
      <header className="pointer-events-none fixed top-4 right-0 left-0 z-50 flex justify-center px-4">
        <div
          className={`pointer-events-auto flex h-[60px] w-full max-w-[1400px] items-center justify-between gap-8 rounded-full py-1.5 pr-1.5 pl-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] md:w-auto md:max-w-none md:justify-start ${bar}`}
        >
          <Link href="/" className="shrink-0 text-[15px] font-medium tracking-tight">
            Rajesh®
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {nav.map((link) => {
              const current = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`text-[14px] font-medium ${linkTone}`}
                >
                  <LetterRoll text={link.label} />
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            className={`group hidden h-11 shrink-0 items-center rounded-full py-1.5 pr-1.5 pl-5 text-[14px] font-medium md:inline-flex ${chip}`}
          >
            <LetterRoll text="Let’s talk" />
            <span
              aria-hidden
              className={`ml-3 grid h-8 w-8 place-items-center rounded-full text-[13px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                onDark || open ? "bg-white text-ink" : "bg-ink text-white"
              }`}
            >
              ↗
            </span>
          </Link>

          <button
            type="button"
            className={`h-11 rounded-full px-5 text-[14px] font-medium md:hidden ${chip}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => (open ? closeMenu() : setOpen(true))}
          >
            <LetterRoll text={open ? "Close" : "Menu"} />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Primary"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-white px-8 pt-28 pb-16 md:hidden"
          >
            {nav.map((link) => {
              const current = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  onClick={closeMenu}
                  className="border-t border-line py-4 text-[clamp(36px,6vw,56px)] leading-none tracking-tight"
                >
                  <LetterRoll text={link.label} />
                </Link>
              );
            })}
            <a href={`mailto:${studio.email}`} onClick={closeMenu} className="mt-8 text-[15px] text-muted">
              {studio.email}
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}
