"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-reveal-ready", "");
    if (!("IntersectionObserver" in window)) {
      root.classList.remove("reveal-on");
      return;
    }

    const showAnchorTarget = (hash: string) => {
      const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      if (!target) return;
      target.querySelectorAll("[data-reveal]").forEach((item) => {
        item.setAttribute("data-reveal-instant", "");
        item.setAttribute("data-revealed", "");
      });
    };

    const showOnAnchorClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      const destination = new URL(link.href, window.location.href);
      if (destination.pathname !== window.location.pathname) return;
      showAnchorTarget(destination.hash);
    };

    let observerResponded = false;
    const revealObserver = new IntersectionObserver(
      (entries) => {
        observerResponded = true;
        for (const entry of entries) {
          const isGroup = entry.target.hasAttribute("data-reveal-group");
          const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
          const seenEnough = entry.isIntersecting && (isGroup || entry.intersectionRatio >= 0.2);
          if (!seenEnough && !scrolledPast) continue;

          const items = isGroup ? Array.from(entry.target.querySelectorAll<HTMLElement>("[data-reveal]")) : [entry.target as HTMLElement];
          items.forEach((item, index) => {
            item.style.setProperty("--reveal-index", String(Math.min(index, 5)));
            item.setAttribute("data-revealed", "");
          });
          revealObserver.unobserve(entry.target);
        }
      },
      { threshold: [0, 0.2] },
    );

    showAnchorTarget(window.location.hash);
    document.addEventListener("click", showOnAnchorClick);

    document.querySelectorAll("[data-reveal]").forEach((item) => {
      if (item.closest("[data-reveal-group]") || item.hasAttribute("data-revealed")) return;
      revealObserver.observe(item);
    });
    document.querySelectorAll("[data-reveal-group]").forEach((group) => {
      if (!group.querySelector("[data-reveal]:not([data-revealed])")) return;
      revealObserver.observe(group);
    });

    const silenceTimer = window.setTimeout(() => {
      if (!observerResponded && document.querySelector("[data-reveal]")) root.classList.remove("reveal-on");
    }, 3000);

    return () => {
      window.clearTimeout(silenceTimer);
      document.removeEventListener("click", showOnAnchorClick);
      revealObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
