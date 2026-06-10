import Link from "next/link";
import Image from "next/image";
import Shot from "./components/Shot";

export default function Home() {
  return (
    <main>
      {/* ============ HERO ============ */}
      <header className="hero" data-screen-label="Hero">
        <div className="hero-glow" data-parallax="-.04"></div>
        <div className="wrap hero-inner">
          <div className="hero-top reveal">
            <span className="eyebrow">Développeur web indépendant</span>
            <span className="eyebrow no-tick hero-loc">
              Bourgogne-Franche-Comté · Paris · à distance
            </span>
          </div>

          <h1 className="display hero-title">
            <span className="line-mask d1">
              <span>Des sites web qui</span>
            </span>
            <span className="line-mask d2">
              <span>
                <em className="accent-text">travaillent</em> pour
              </span>
            </span>
            <span className="line-mask d3">
              <span>votre activité.</span>
            </span>
          </h1>

          <div className="hero-foot">
            <p className="lead reveal reveal-delay-2">
              Je conçois et je refais des sites rapides, bien référencés et faciles à gérer —
              pour artisans, indépendants et petites entreprises. Un seul interlocuteur, du
              brief à la mise en ligne.
            </p>
            <div className="hero-actions reveal reveal-delay-3">
              <Link href="/realisations" className="btn btn-primary magnetic">
                <span className="btn-label">
                  Voir les réalisations <span className="arrow">→</span>
                </span>
              </Link>
              <Link href="/contact" className="btn btn-ghost magnetic">
                <span className="btn-label">Parler de votre projet</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-visual wrap reveal reveal-delay-2">
          <div className="shot-frame hero-ph">
            <Image
              src="/sitemoderne.jpeg"
              alt="Aperçu d'un site web moderne réalisé par Eurekadev"
              fill
              priority
              sizes="(max-width:760px) 100vw, 1200px"
              style={{ objectFit: "cover" }}
            />
            <div className="hero-ph-ui">
              <div className="ph-bar">
                <i></i>
                <i></i>
                <i></i>
              </div>
            </div>
          </div>
          <div className="hero-badges">
            <div className="hero-badge">
              <span className="mono-num">100/100</span>
              <span>PageSpeed visé</span>
            </div>
            <div className="hero-badge">
              <span className="mono-num">&lt; 1s</span>
              <span>Temps de chargement</span>
            </div>
          </div>
        </div>

        <a href="#services" className="scroll-cue mono-num">
          ↓ scroll
        </a>
      </header>

      {/* ============ MARQUEE ============ */}
      <section className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span className="marquee-item">
            Next.js<span className="dot"></span>
          </span>
          <span className="marquee-item muted">
            SEO<span className="dot"></span>
          </span>
          <span className="marquee-item">
            Performance<span className="dot"></span>
          </span>
          <span className="marquee-item muted">
            Sur mesure<span className="dot"></span>
          </span>
          <span className="marquee-item">
            Mobile-first<span className="dot"></span>
          </span>
          <span className="marquee-item muted">
            Maintenance<span className="dot"></span>
          </span>
          <span className="marquee-item">
            Next.js<span className="dot"></span>
          </span>
          <span className="marquee-item muted">
            SEO<span className="dot"></span>
          </span>
          <span className="marquee-item">
            Performance<span className="dot"></span>
          </span>
          <span className="marquee-item muted">
            Sur mesure<span className="dot"></span>
          </span>
          <span className="marquee-item">
            Mobile-first<span className="dot"></span>
          </span>
          <span className="marquee-item muted">
            Maintenance<span className="dot"></span>
          </span>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="section" id="services" data-screen-label="Services">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">(01) — Ce que je propose</span>
            <h2 className="display">
              Une présence en ligne
              <br />
              complète, sans friction.
            </h2>
          </div>

          <div className="svc-list">
            <Link href="/services" className="svc-row reveal">
              <span className="svc-no mono-num">01</span>
              <div className="svc-main">
                <h3 className="display">Création de site web</h3>
                <p>
                  Sites vitrines, e-commerce léger, landing pages. Modernes, rapides et pensés
                  pour convertir.
                </p>
              </div>
              <span className="svc-arrow">↗</span>
            </Link>
            <Link href="/services" className="svc-row reveal">
              <span className="svc-no mono-num">02</span>
              <div className="svc-main">
                <h3 className="display">Refonte de site</h3>
                <p>
                  Modernisation du design, passage mobile-first, nettoyage technique et gains de
                  performance.
                </p>
              </div>
              <span className="svc-arrow">↗</span>
            </Link>
            <Link href="/services" className="svc-row reveal">
              <span className="svc-no mono-num">03</span>
              <div className="svc-main">
                <h3 className="display">SEO &amp; contenu</h3>
                <p>
                  Audit, optimisation technique, structure et contenu travaillé pour remonter sur
                  Google.
                </p>
              </div>
              <span className="svc-arrow">↗</span>
            </Link>
            <Link href="/services" className="svc-row reveal">
              <span className="svc-no mono-num">04</span>
              <div className="svc-main">
                <h3 className="display">Maintenance</h3>
                <p>
                  Mises à jour, sauvegardes, sécurité et petites évolutions régulières. L&apos;esprit
                  tranquille.
                </p>
              </div>
              <span className="svc-arrow">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ RÉALISATIONS ============ */}
      <section className="section work" id="work" data-screen-label="Réalisations">
        <div className="wrap">
          <div className="sec-head split reveal">
            <div>
              <span className="eyebrow">(02) — Réalisations</span>
              <h2 className="display">
                Projets tests,
                <br />
                qualité réelle.
              </h2>
            </div>
            <p className="lead">
              Phase de lancement. Ces projets sont fictifs mais traités comme de vrais mandats :
              cahier des charges, maquettes, dev, SEO, performance.
            </p>
          </div>
        </div>

        <div className="wrap work-grid">
          <Link href="/realisations#maison-des-pains" className="work-card reveal">
            <Shot
              src="/lamdp4.png"
              alt="La Maison des Pains — site vitrine de boulangerie artisanale"
              className="work-ph"
              parallax="-.02"
              sizes="(max-width:820px) 100vw, 33vw"
            />
            <div className="work-meta">
              <div>
                <span className="work-cat mono-num">Boulangerie artisanale</span>
                <h3 className="display">La Maison des Pains</h3>
              </div>
              <span className="work-go">Voir le projet →</span>
            </div>
          </Link>
          <Link
            href="/realisations#auto-performance"
            className="work-card reveal reveal-delay-1 offset"
          >
            <Shot
              src="/ap21-4.png"
              alt="Auto Performance 21 — site vitrine de garage automobile avec prise de rendez-vous"
              className="work-ph"
              parallax="-.02"
              sizes="(max-width:820px) 100vw, 33vw"
            />
            <div className="work-meta">
              <div>
                <span className="work-cat mono-num">Garage automobile</span>
                <h3 className="display">Auto Performance 21</h3>
              </div>
              <span className="work-go">Voir le projet →</span>
            </div>
          </Link>
          <Link href="/realisations#les-petits-liens" className="work-card reveal">
            <Shot
              src="/lpl4.png"
              alt="Les Petits Liens — site vitrine de micro-crèche"
              className="work-ph"
              parallax="-.02"
              sizes="(max-width:820px) 100vw, 33vw"
            />
            <div className="work-meta">
              <div>
                <span className="work-cat mono-num">Micro-crèche</span>
                <h3 className="display">Les Petits Liens</h3>
              </div>
              <span className="work-go">Voir le projet →</span>
            </div>
          </Link>
        </div>
        <div className="wrap work-all reveal">
          <Link href="/realisations" className="link-underline">
            Toutes les réalisations →
          </Link>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="section process" data-screen-label="Process">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">(03) — Process</span>
            <h2 className="display">
              Simple, transparent,
              <br />
              efficace — en 4 étapes.
            </h2>
          </div>
          <div className="proc-grid">
            <div className="proc-step reveal">
              <span className="proc-no mono-num">01</span>
              <h3 className="display">Découverte &amp; audit</h3>
              <p>Appel, compréhension du métier, analyse de l&apos;existant et des objectifs.</p>
            </div>
            <div className="proc-step reveal reveal-delay-1">
              <span className="proc-no mono-num">02</span>
              <h3 className="display">Structure &amp; maquettes</h3>
              <p>Arborescence, wireframes, design validé avant la moindre ligne de code.</p>
            </div>
            <div className="proc-step reveal reveal-delay-2">
              <span className="proc-no mono-num">03</span>
              <h3 className="display">Développement</h3>
              <p>Code propre (Next.js / WP), performance et SEO intégrés dès le départ.</p>
            </div>
            <div className="proc-step reveal reveal-delay-3">
              <span className="proc-no mono-num">04</span>
              <h3 className="display">Mise en ligne</h3>
              <p>Recette, mise en production, suivi et maintenance dans la durée.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHY / STATS ============ */}
      <section className="section why" data-screen-label="Pourquoi">
        <div className="wrap why-grid">
          <div className="why-left reveal">
            <span className="eyebrow">(04) — Pourquoi un dev indépendant</span>
            <h2 className="display">Celui qui comprend votre besoin est celui qui code.</h2>
          </div>
          <div className="why-right">
            <div className="why-item reveal">
              <span className="why-tick">✓</span>
              <div>
                <strong>Interlocuteur unique.</strong> Pas d&apos;intermédiaire, pas de téléphone
                arabe. Vous parlez directement à la personne qui construit.
              </div>
            </div>
            <div className="why-item reveal reveal-delay-1">
              <span className="why-tick">✓</span>
              <div>
                <strong>Tech moderne.</strong> Next.js, solutions sur mesure, zéro thème lourd ni
                usine à gaz qui rame.
              </div>
            </div>
            <div className="why-item reveal reveal-delay-2">
              <span className="why-tick">✓</span>
              <div>
                <strong>Transparence totale.</strong> Devis clair, explications simples, aucun
                jargon inutile.
              </div>
            </div>
          </div>
        </div>
        <div className="wrap stats reveal">
          <div className="stat">
            <span className="stat-num display">
              <span data-count="100">0</span>
            </span>
            <span className="stat-lab">Score performance visé</span>
          </div>
          <div className="stat">
            <span className="stat-num display">
              <span data-count="1" data-dec="0" data-suffix="s">
                0
              </span>
            </span>
            <span className="stat-lab">Objectif de chargement</span>
          </div>
          <div className="stat">
            <span className="stat-num display">
              <span data-count="100" data-suffix="%">
                0
              </span>
            </span>
            <span className="stat-lab">Mobile-first &amp; accessible</span>
          </div>
          <div className="stat">
            <span className="stat-num display">
              <span data-count="1">0</span>
            </span>
            <span className="stat-lab">Seul interlocuteur</span>
          </div>
        </div>
      </section>
    </main>
  );
}
