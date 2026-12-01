"use client";

import { useEffect } from "react";

type RevealKind = "mask" | "kicker" | "card" | "photo";

/**
 * Capa de movimiento del portfolio.
 *
 * No altera el markup ni los estilos de la página: marca los nodos que ya
 * existen con [data-reveal] y los revela cuando entran en viewport. Al
 * terminar la entrada retira el atributo para que el resto del CSS (hover,
 * transiciones) recupere el control sin peleas de especificidad.
 */
const REVEALS: { selector: string; kind?: RevealKind }[] = [
  { selector: ".about .section-kicker", kind: "kicker" },
  { selector: ".about-statement h2", kind: "mask" },
  { selector: ".profile-row" },
  { selector: ".intro-photos figure", kind: "photo" },
  { selector: ".work .section-kicker", kind: "kicker" },
  { selector: ".work .section-title", kind: "mask" },
  { selector: ".project-card", kind: "card" },
  { selector: ".music .section-kicker", kind: "kicker" },
  { selector: ".music .section-title", kind: "mask" },
  { selector: ".music-description" },
  { selector: ".music-photo", kind: "photo" },
  { selector: ".music-place" },
  { selector: ".gallery .section-kicker", kind: "kicker" },
  { selector: ".gallery .section-title", kind: "mask" },
  { selector: ".gallery-item", kind: "photo" },
  { selector: ".contact .section-kicker", kind: "kicker" },
  { selector: ".contact h2", kind: "mask" },
  { selector: ".email-link" },
  { selector: ".contact-meta" },
];

const STAGGER_MS = 70;
const STAGGER_MAX = 6;

export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    const settle = (el: HTMLElement) => {
      if (el.dataset.motion === "done") return;
      el.dataset.motion = "done";
      el.removeAttribute("data-reveal");
      el.style.removeProperty("--rv-delay");
    };

    if (!reduceMotion && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            observer.unobserve(el);
            el.classList.add("is-inview");

            const finish = () => {
              el.removeEventListener("transitionend", onEnd);
              settle(el);
            };
            const onEnd = (event: TransitionEvent) => {
              if (event.target === el) finish();
            };
            el.addEventListener("transitionend", onEnd);
            window.setTimeout(finish, 2600);
          }
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
      );

      const counter = new Map<Element, number>();
      const pending: HTMLElement[] = [];

      for (const spec of REVEALS) {
        document.querySelectorAll<HTMLElement>(spec.selector).forEach((el) => {
          if (el.dataset.motion === "done") return;
          if (!el.hasAttribute("data-reveal")) {
            const parent = el.parentElement ?? document.body;
            const index = counter.get(parent) ?? 0;
            counter.set(parent, index + 1);
            el.dataset.reveal = spec.kind ?? "rise";
            el.style.setProperty("--rv-delay", `${Math.min(index, STAGGER_MAX) * STAGGER_MS}ms`);
          }
          pending.push(el);
        });
      }

      root.classList.add("motion");
      pending.forEach((el) => observer.observe(el));
      cleanups.push(() => {
        observer.disconnect();
        root.classList.remove("motion");
      });
    } else {
      root.classList.remove("motion");
    }

    /* Barra de progreso de lectura. */
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    cleanups.push(() => bar.remove());

    /* Deriva: la foto del hero y cada columna de la galería a distinta
       velocidad. Muy sutil, apagada con movimiento reducido o en mobile. */
    const parallax: { el: HTMLElement; factor: number; max: number }[] = [];
    if (!reduceMotion && !window.matchMedia("(max-width: 680px)").matches) {
      const hero = document.querySelector<HTMLElement>(".hero-portrait-wrap");
      if (hero) parallax.push({ el: hero, factor: 34, max: 16 });
      const factors = [26, -18, 32];
      document.querySelectorAll<HTMLElement>(".gallery-column").forEach((el, index) => {
        parallax.push({ el, factor: factors[index] ?? 20, max: 18 });
      });
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
      if (parallax.length === 0) return;
      const viewport = window.innerHeight;
      for (const item of parallax) {
        const rect = item.el.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - viewport / 2) / viewport;
        const value = Math.max(-item.max, Math.min(item.max, offset * item.factor));
        item.el.style.setProperty("--drift", `${value.toFixed(2)}px`);
      }
    };
    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    cleanups.push(() => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    });

    /* Scrollspy: el link de la sección que cruza el centro queda marcado. */
    const navLinks = new Map<string, HTMLAnchorElement>();
    document.querySelectorAll<HTMLAnchorElement>('.topnav a[href^="#"]').forEach((link) => {
      const id = link.getAttribute("href")?.slice(1);
      if (id) navLinks.set(id, link);
    });
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"))
      .filter((section) => navLinks.has(section.id));
    if (sections.length > 0) {
      const spy = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const id = entry.target.id;
            navLinks.forEach((link, key) => {
              if (key === id) link.dataset.active = "true";
              else delete link.dataset.active;
            });
          }
        },
        { rootMargin: "-46% 0px -46% 0px", threshold: 0 },
      );
      sections.forEach((section) => spy.observe(section));
      cleanups.push(() => spy.disconnect());
    }

    /* Luz que sigue al cursor en las tarjetas de proyecto. */
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const rect = card.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;
          const x = ((event.clientX - rect.left) / rect.width) * 100;
          const y = ((event.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty("--mx", `${x.toFixed(1)}%`);
          card.style.setProperty("--my", `${y.toFixed(1)}%`);
        };
        card.addEventListener("pointermove", onMove, { passive: true });
        cleanups.push(() => card.removeEventListener("pointermove", onMove));
      });
    }

    return () => {
      cleanups.forEach((dispose) => dispose());
    };
  }, []);

  return null;
}
