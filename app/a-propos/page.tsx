import type { Metadata } from "next";
import Link from "next/link";
import Shot from "../components/Shot";

export const metadata: Metadata = {
  title: "À propos — Eurekadev",
  description:
    "Développeur web indépendant. Un seul interlocuteur, de l'écoute au code, pour des sites simples, rapides et durables.",
};

export default function APropos() {
  return (
    <main>
      <header className="page-hero" data-screen-label="À propos — hero">
        <div className="wrap about-hero">
          <div>
            <span className="eyebrow reveal">À propos</span>
            <h1 className="display page-title">
              <span className="line-mask d1">
                <span>Un dev. Pas</span>
              </span>
              <span className="line-mask d2">
                <span>
                  une <em className="accent-text">usine.</em>
                </span>
              </span>
            </h1>
            <p className="lead reveal reveal-delay-2">
              Je suis développeur web indépendant. Je conçois et je code moi-même les sites de mes
              clients — pas d&apos;intermédiaire, pas de sous-traitance offshore, pas de thème
              acheté et bricolé.
            </p>
          </div>
          <div className="about-portrait reveal reveal-delay-1">
            <Shot
              src="/pp.jpeg"
              alt="Danny Grangeot, développeur web indépendant"
              parallax="-.03"
              style={{ aspectRatio: "3/4" }}
              sizes="(max-width:820px) 100vw, 40vw"
            />
          </div>
        </div>
      </header>

      {/* Manifesto */}
      <section className="section" data-screen-label="Manifeste">
        <div className="wrap">
          <p className="manifesto reveal">
            «&nbsp;La plupart des petites entreprises n&apos;ont pas besoin d&apos;un site
            compliqué. Elles ont besoin d&apos;un site <span className="accent-text">clair</span>,
            rapide, qu&apos;on trouve sur Google et qu&apos;on peut faire évoluer. C&apos;est
            exactement ce que je construis.&nbsp;»
          </p>
        </div>
      </section>

      <hr className="divider" />

      {/* Approach */}
      <section className="section" data-screen-label="Approche">
        <div className="wrap approach-grid">
          <div className="sec-head reveal" style={{ margin: 0 }}>
            <span className="eyebrow">Ma façon de travailler</span>
            <h2 className="display">
              Simple à vivre,
              <br />
              sérieux sur le fond.
            </h2>
          </div>
          <div className="approach-list">
            <div className="approach-item reveal">
              <span className="mono-num">01</span>
              <div>
                <h3 className="display">J&apos;écoute d&apos;abord</h3>
                <p>
                  Avant de parler technique, je comprends votre métier, vos clients et ce qui doit
                  changer pour vous.
                </p>
              </div>
            </div>
            <div className="approach-item reveal reveal-delay-1">
              <span className="mono-num">02</span>
              <div>
                <h3 className="display">Je parle clair</h3>
                <p>
                  Pas de jargon. Des explications simples, un devis détaillé, et vous savez toujours
                  où en est le projet.
                </p>
              </div>
            </div>
            <div className="approach-item reveal reveal-delay-2">
              <span className="mono-num">03</span>
              <div>
                <h3 className="display">Je code propre</h3>
                <p>
                  Du code moderne et léger (Next.js / WordPress sur mesure), pensé pour la vitesse,
                  le SEO et la durée.
                </p>
              </div>
            </div>
            <div className="approach-item reveal reveal-delay-3">
              <span className="mono-num">04</span>
              <div>
                <h3 className="display">Je reste joignable</h3>
                <p>
                  Une fois le site en ligne, je ne disparais pas. Maintenance, conseils et
                  évolutions, dans la durée.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* Stack */}
      <section className="section" data-screen-label="Stack">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Outils &amp; technologies</span>
            <h2 className="display">
              Une stack moderne,
              <br />
              choisie pour vous, pas pour moi.
            </h2>
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            <span className="marquee-item">
              Next.js<span className="dot"></span>
            </span>
            <span className="marquee-item muted">
              React<span className="dot"></span>
            </span>
            <span className="marquee-item">
              WordPress<span className="dot"></span>
            </span>
            <span className="marquee-item muted">
              Tailwind<span className="dot"></span>
            </span>
            <span className="marquee-item">
              Vercel<span className="dot"></span>
            </span>
            <span className="marquee-item muted">
              SEO<span className="dot"></span>
            </span>
            <span className="marquee-item">
              Next.js<span className="dot"></span>
            </span>
            <span className="marquee-item muted">
              React<span className="dot"></span>
            </span>
            <span className="marquee-item">
              WordPress<span className="dot"></span>
            </span>
            <span className="marquee-item muted">
              Tailwind<span className="dot"></span>
            </span>
            <span className="marquee-item">
              Vercel<span className="dot"></span>
            </span>
            <span className="marquee-item muted">
              SEO<span className="dot"></span>
            </span>
          </div>
        </div>
        <div className="wrap values-grid">
          <div className="value-card reveal">
            <h3 className="display">Léger par principe</h3>
            <p>
              Pas de thème de 12 Mo bourré de plugins. Juste ce dont votre site a besoin — et rien
              de plus.
            </p>
          </div>
          <div className="value-card reveal reveal-delay-1">
            <h3 className="display">Mobile d&apos;abord</h3>
            <p>
              La majorité de vos visiteurs sont sur téléphone. Le site est conçu pour eux en
              priorité.
            </p>
          </div>
          <div className="value-card reveal reveal-delay-2">
            <h3 className="display">Propriété totale</h3>
            <p>
              Le site, le domaine, les comptes : tout reste à votre nom. Vous n&apos;êtes
              prisonnier de personne.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap cta-band reveal">
          <h2 className="display">On fait connaissance ?</h2>
          <p className="lead">
            Le plus simple, c&apos;est d&apos;en parler. Expliquez-moi votre activité, je vous dis
            comment je peux aider.
          </p>
          <Link href="/contact" className="btn btn-primary magnetic" data-strength=".2">
            <span className="btn-label">
              Me contacter <span className="arrow">→</span>
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
