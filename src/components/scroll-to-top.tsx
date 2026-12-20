"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/**
 * Floating scroll-to-top button, variant D (progress ring).
 * Fixed bottom-right, appears after 400px of scrolling. The ring fills
 * with the rust accent as the page scrolls; clicking smooth-scrolls to top.
 * Rendered in [locale]/layout.tsx so it shows on every page, ID and EN.
 * Label reuses Footer.backToTop ("Kembali ke atas" / "Back to top").
 */
export function ScrollToTop() {
  const t = useTranslations("Footer");
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
      setVisible(window.scrollY > 400);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const r = 24;
  const circumference = 2 * Math.PI * r;

  return (
    <button
      type="button"
      aria-label={t("backToTop")}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "auto"
            : "smooth",
        })
      }
      className={`fixed bottom-6 right-6 z-50 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-paper shadow-[0_2px_12px_rgba(16,16,16,0.18)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-base ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <svg
        width="52"
        height="52"
        viewBox="0 0 52 52"
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="26"
          cy="26"
          r={r}
          fill="none"
          stroke="var(--border)"
          strokeWidth="3"
        />
        <circle
          cx="26"
          cy="26"
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
        />
      </svg>
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M9 14V4M4 8.5 9 3.5 14 8.5"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
