"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

// Deterministic 9x9 QR-like matrix (same on server & client — no hydration drift).
// `2` = finder-eye module (always lit), `1` = lit data module, `0` = dim.
function buildMatrix(): number[] {
  const N = 9;
  const cells: number[] = [];
  const inEye = (x: number, y: number) => {
    const eye = (ox: number, oy: number) =>
      x >= ox && x <= ox + 2 && y >= oy && y <= oy + 2;
    return eye(0, 0) || eye(N - 3, 0) || eye(0, N - 3);
  };
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if (inEye(x, y)) {
        // ring shape for the finder eyes (lit border + center dot)
        const lx = x < 3 ? x : x - (N - 3);
        const ly = y < 3 ? y : y - (N - 3);
        const edge = lx === 0 || lx === 2 || ly === 0 || ly === 2;
        const center = lx === 1 && ly === 1;
        cells.push(edge || center ? 2 : 0);
      } else {
        cells.push((x * 7 + y * 13 + x * y * 3) % 5 === 0 ? 1 : 0);
      }
    }
  }
  return cells;
}

const MATRIX = buildMatrix();

export default function QrExperience() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage) return;

    // Cursor-tracked spotlight over the whole stage
    const onStageMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      stage.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      stage.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    stage.addEventListener("pointermove", onStageMove);

    // 3D tilt + sheen on the card
    let onCardMove: ((e: PointerEvent) => void) | null = null;
    let onCardLeave: (() => void) | null = null;
    if (card && !reduce) {
      onCardMove = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--ry", `${(px - 0.5) * 10}deg`);
        card.style.setProperty("--rx", `${(0.5 - py) * 10}deg`);
        card.style.setProperty("--cx", `${px * 100}%`);
        card.style.setProperty("--cy", `${py * 100}%`);
      };
      onCardLeave = () => {
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--rx", "0deg");
      };
      card.addEventListener("pointermove", onCardMove);
      card.addEventListener("pointerleave", onCardLeave);
    }

    return () => {
      stage.removeEventListener("pointermove", onStageMove);
      if (card && onCardMove) card.removeEventListener("pointermove", onCardMove);
      if (card && onCardLeave) card.removeEventListener("pointerleave", onCardLeave);
    };
  }, []);

  return (
    <section className="qr-stage" ref={stageRef} data-screen-label="QR Code">
      <div className="qr-aurora" aria-hidden="true"></div>
      <div className="qr-grid-bg" aria-hidden="true"></div>
      <div className="qr-spotlight" aria-hidden="true"></div>

      <div className="qr-inner">
        {/* Scanner badge */}
        <div className="qr-badge reveal" data-parallax="-.03" aria-hidden="true">
          <div className="qr-modules">
            {MATRIX.map((m, i) => (
              <i
                key={i}
                className={`qr-mod${m ? " on" : ""}`}
                style={{ animationDelay: `${((i % 9) + Math.floor(i / 9)) * 0.06}s` }}
              />
            ))}
          </div>
          <div className="qr-scan"></div>
          <div className="qr-face">
            <span>🤓</span>
          </div>
        </div>

        <h1 className="display qr-title reveal">
          <span className="qr-glitch" data-text="Bien vu.">
            Bien vu<span className="accent-text">.</span>
          </span>
        </h1>
        <p className="qr-sub reveal reveal-delay-1">Vous venez de scanner mon QR code.</p>
        <p className="qr-intro reveal reveal-delay-2">
          Ce petit carré n&apos;est pas là par hasard : il vous amène droit chez le développeur qui
          va donner une vraie présence en ligne à votre activité.
        </p>

        <div className="qr-card reveal reveal-delay-2" ref={cardRef}>
          <div className="qr-card-sheen" aria-hidden="true"></div>
          <h3>En deux mots</h3>
          <p>
            Je m&apos;appelle Danny Grangeot, développeur web indépendant. Je crée et je refais des
            sites rapides, soignés et bien référencés pour les artisans, indépendants et petites
            entreprises.
          </p>
          <p className="qr-aside">Un seul interlocuteur, du premier échange à la mise en ligne.</p>
        </div>

        <span className="eyebrow no-tick qr-cta-label reveal reveal-delay-3">
          On regarde ce que je peux faire pour vous ?
        </span>

        <div className="qr-actions reveal reveal-delay-3">
          <Link href="/realisations" className="btn btn-primary magnetic" data-strength=".2">
            <span className="btn-label">
              Voir mes réalisations <span className="arrow">→</span>
            </span>
          </Link>
          <Link href="/contact" className="btn btn-ghost magnetic" data-strength=".2">
            <span className="btn-label">Démarrer un projet</span>
          </Link>
        </div>

        <Link href="/" className="link-underline qr-flee reveal reveal-delay-4">
          Retour à l&apos;accueil →
        </Link>
      </div>
    </section>
  );
}
