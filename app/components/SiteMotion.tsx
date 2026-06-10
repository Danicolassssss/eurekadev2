"use client";

import { useEffect } from "react";

/**
 * EUREKADEV — Motion & interactions partagées
 * Faithful port of the prototype's site.js into a client effect.
 * Handles: custom cursor, magnetic buttons, scroll reveals, parallax,
 * nav hide/scrolled, mobile menu, count-up stats, page-transition curtain,
 * and active nav-link highlighting.
 */
export default function SiteMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

    const cleanups: Array<() => void> = [];
    const created: HTMLElement[] = [];

    /* ---------- Active nav link (was hardcoded per page in the prototype) ---------- */
    {
      const path = window.location.pathname.replace(/\/+$/, "") || "/";
      document.querySelectorAll<HTMLAnchorElement>(".nav-links a").forEach((a) => {
        const href = (a.getAttribute("href") || "").replace(/\/+$/, "") || "/";
        if (href === path) a.classList.add("active");
      });
    }

    /* ---------- Custom cursor ---------- */
    if (fine && !reduce) {
      const dot = document.createElement("div");
      dot.className = "cursor-dot";
      const ring = document.createElement("div");
      ring.className = "cursor-ring";
      document.body.append(dot, ring);
      created.push(dot, ring);

      let mx = innerWidth / 2,
        my = innerHeight / 2,
        rx = mx,
        ry = my;
      let raf = 0;

      const onMove = (e: MouseEvent) => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
      };
      addEventListener("mousemove", onMove);

      const loop = () => {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
        raf = requestAnimationFrame(loop);
      };
      loop();

      const onDown = () => ring.classList.add("is-down");
      const onUp = () => ring.classList.remove("is-down");
      addEventListener("mousedown", onDown);
      addEventListener("mouseup", onUp);

      const hoverSel = 'a, button, .magnetic, [data-cursor="hover"]';
      const onOver = (e: MouseEvent) => {
        if ((e.target as Element)?.closest?.(hoverSel)) ring.classList.add("is-hover");
      };
      const onOut = (e: MouseEvent) => {
        if ((e.target as Element)?.closest?.(hoverSel)) ring.classList.remove("is-hover");
      };
      document.addEventListener("mouseover", onOver);
      document.addEventListener("mouseout", onOut);

      cleanups.push(() => {
        cancelAnimationFrame(raf);
        removeEventListener("mousemove", onMove);
        removeEventListener("mousedown", onDown);
        removeEventListener("mouseup", onUp);
        document.removeEventListener("mouseover", onOver);
        document.removeEventListener("mouseout", onOut);
      });
    }

    /* ---------- Magnetic buttons ---------- */
    if (fine && !reduce) {
      document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
        const strength = parseFloat(el.dataset.strength || ".3");
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - (r.left + r.width / 2)) * strength;
          const y = (e.clientY - (r.top + r.height / 2)) * strength;
          el.style.transform = `translate(${x}px,${y}px)`;
          const lbl = el.querySelector<HTMLElement>(".btn-label");
          if (lbl) lbl.style.transform = `translate(${x * 0.35}px,${y * 0.35}px)`;
        };
        const onLeave = () => {
          el.style.transform = "";
          const lbl = el.querySelector<HTMLElement>(".btn-label");
          if (lbl) lbl.style.transform = "";
        };
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    /* ---------- Scroll reveals ---------- */
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal, .line-mask").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    // Failsafe: never leave content hidden if IO is throttled/blocked
    const failsafe = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in), .line-mask:not(.in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight) el.classList.add("in");
      });
    }, 1800);
    cleanups.push(() => clearTimeout(failsafe));

    const onLoad = () => {
      document.querySelectorAll(".reveal:not(.in), .line-mask:not(.in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight * 1.1) el.classList.add("in");
      });
    };
    addEventListener("load", onLoad);
    cleanups.push(() => removeEventListener("load", onLoad));

    /* ---------- Parallax ---------- */
    const para = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    const onParaScroll = () => {
      const vh = innerHeight;
      para.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0");
        const r = el.getBoundingClientRect();
        const offset = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translateY(${(-offset * speed).toFixed(1)}px)`;
      });
    };
    if (!reduce && para.length) {
      addEventListener("scroll", onParaScroll, { passive: true });
      onParaScroll();
      cleanups.push(() => removeEventListener("scroll", onParaScroll));
    }

    /* ---------- Nav: hide on scroll down, show on up + scrolled bg ---------- */
    const nav = document.querySelector(".nav");
    if (nav) {
      let last = 0;
      const onNavScroll = () => {
        const y = scrollY;
        nav.classList.toggle("scrolled", y > 40);
        if (y > last && y > 320) nav.classList.add("hide");
        else nav.classList.remove("hide");
        last = y;
      };
      addEventListener("scroll", onNavScroll, { passive: true });
      cleanups.push(() => removeEventListener("scroll", onNavScroll));
    }

    /* ---------- Mobile menu ---------- */
    const burger = document.querySelector<HTMLButtonElement>(".nav-burger");
    const menu = document.querySelector<HTMLElement>(".mobile-menu");
    if (burger && menu) {
      const onBurger = () => {
        const open = menu.classList.toggle("open");
        burger.classList.toggle("open", open);
        document.body.style.overflow = open ? "hidden" : "";
      };
      burger.addEventListener("click", onBurger);
      cleanups.push(() => burger.removeEventListener("click", onBurger));

      const linkHandlers: Array<[HTMLAnchorElement, () => void]> = [];
      menu.querySelectorAll("a").forEach((a) => {
        const h = () => {
          menu.classList.remove("open");
          burger.classList.remove("open");
          document.body.style.overflow = "";
        };
        a.addEventListener("click", h);
        linkHandlers.push([a, h]);
      });
      cleanups.push(() => linkHandlers.forEach(([a, h]) => a.removeEventListener("click", h)));
    }

    /* ---------- Count-up stats ---------- */
    const counters = document.querySelectorAll<HTMLElement>("[data-count]");
    if (counters.length) {
      const cio = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            cio.unobserve(e.target);
            const el = e.target as HTMLElement;
            const target = parseFloat(el.dataset.count || "0");
            const dur = 1400;
            const dec = parseInt(el.dataset.dec || "0", 10) | 0;
            const suffix = el.dataset.suffix || "";
            let start = 0;
            const step = (t: number) => {
              if (!start) start = t;
              const p = Math.min((t - start) / dur, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              el.textContent = (target * eased).toFixed(dec) + suffix;
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach((c) => cio.observe(c));
      cleanups.push(() => cio.disconnect());
    }

    /* ---------- Page transition curtain (exit only) ---------- */
    const curtain = document.querySelector<HTMLElement>(".curtain");
    const navHandlers: Array<[HTMLAnchorElement, (e: MouseEvent) => void]> = [];
    if (!reduce) {
      document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) => {
        const href = a.getAttribute("href");
        if (
          !href ||
          href.startsWith("#") ||
          href.startsWith("http") ||
          href.startsWith("mailto") ||
          a.target === "_blank"
        )
          return;
        const onClick = (e: MouseEvent) => {
          e.preventDefault();
          let c = curtain;
          if (!c) {
            c = document.createElement("div");
            c.className = "curtain";
            c.innerHTML = '<span class="c-mark">eurekadev</span>';
            document.body.append(c);
            c.getBoundingClientRect();
          }
          c.classList.add("cover");
          setTimeout(() => {
            location.href = href;
          }, 540);
        };
        a.addEventListener("click", onClick);
        navHandlers.push([a, onClick]);
      });
      cleanups.push(() => navHandlers.forEach(([a, h]) => a.removeEventListener("click", h)));
    }

    return () => {
      cleanups.forEach((fn) => fn());
      created.forEach((el) => el.remove());
    };
  }, []);

  return null;
}
