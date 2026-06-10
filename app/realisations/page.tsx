import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Réalisations — Eurekadev",
  description:
    "Projets tests traités comme de vrais mandats : cahier des charges, maquettes, développement, SEO et performance.",
};

export default function Realisations() {
  return (
    <main>
      <header className="page-hero" data-screen-label="Réalisations — hero">
        <div className="wrap">
          <span className="eyebrow reveal">Réalisations</span>
          <h1 className="display page-title">
            <span className="line-mask d1">
              <span>Projets tests,</span>
            </span>
            <span className="line-mask d2">
              <span>
                qualité <em className="accent-text">réelle.</em>
              </span>
            </span>
          </h1>
          <p className="lead reveal reveal-delay-2">
            Phase de lancement. Ces projets sont fictifs, mais chacun a été mené comme un vrai
            mandat client : cahier des charges, maquettes, développement, SEO et performance.
          </p>
        </div>
      </header>

      {/* Case 1 */}
      <section className="section case" id="maison-des-pains" data-screen-label="La Maison des Pains">
        <div className="wrap case-head reveal">
          <div>
            <span className="mono-num">01 / Boulangerie artisanale</span>
            <h2 className="display">La Maison des Pains</h2>
          </div>
          <Link href="/contact" className="link-underline">
            Un projet similaire ? →
          </Link>
        </div>
        <div className="wrap case-hero-ph reveal">
          <div
            className="ph"
            data-label="La Maison des Pains — page d'accueil"
            data-parallax="-.02"
            style={{ aspectRatio: "16/8" }}
          ></div>
        </div>
        <div className="wrap case-body">
          <div className="case-text reveal">
            <p>
              Site vitrine et catalogue produits pour une boulangerie artisanale. L&apos;enjeu :
              mettre en avant le savoir-faire, donner faim, et faciliter la venue en boutique.
            </p>
            <div className="case-tags">
              <span className="chip">Vitrine</span>
              <span className="chip">Catalogue</span>
              <span className="chip">SEO local</span>
              <span className="chip">Next.js</span>
            </div>
          </div>
          <div className="case-stats reveal reveal-delay-1">
            <div className="cstat">
              <span className="cstat-n display">100</span>
              <span className="cstat-l">Score performance</span>
            </div>
            <div className="cstat">
              <span className="cstat-n display">0.8s</span>
              <span className="cstat-l">Chargement</span>
            </div>
            <div className="cstat">
              <span className="cstat-n display">+40%</span>
              <span className="cstat-l">Visibilité locale visée</span>
            </div>
          </div>
        </div>
        <div className="wrap case-gallery reveal">
          <div className="ph" data-label="page produits" style={{ aspectRatio: "4/3" }}></div>
          <div className="ph" data-label="fiche produit" style={{ aspectRatio: "4/3" }}></div>
        </div>
      </section>

      <hr className="divider" />

      {/* Case 2 */}
      <section className="section case" id="auto-performance" data-screen-label="Auto Performance 21">
        <div className="wrap case-head reveal">
          <div>
            <span className="mono-num">02 / Garage automobile</span>
            <h2 className="display">Auto Performance 21</h2>
          </div>
          <Link href="/contact" className="link-underline">
            Un projet similaire ? →
          </Link>
        </div>
        <div className="wrap case-hero-ph reveal">
          <div
            className="ph"
            data-label="Auto Performance 21 — page d'accueil"
            data-parallax="-.02"
            style={{ aspectRatio: "16/8" }}
          ></div>
        </div>
        <div className="wrap case-body">
          <div className="case-text reveal">
            <p>
              Site vitrine avec présentation des prestations, de l&apos;équipe et un système de
              prise de rendez-vous en ligne. Objectif : inspirer confiance et capter des demandes
              qualifiées.
            </p>
            <div className="case-tags">
              <span className="chip">Vitrine</span>
              <span className="chip">Prise de RDV</span>
              <span className="chip">Services</span>
              <span className="chip">SEO</span>
            </div>
          </div>
          <div className="case-stats reveal reveal-delay-1">
            <div className="cstat">
              <span className="cstat-n display">99</span>
              <span className="cstat-l">Score performance</span>
            </div>
            <div className="cstat">
              <span className="cstat-n display">24/7</span>
              <span className="cstat-l">RDV en ligne</span>
            </div>
            <div className="cstat">
              <span className="cstat-n display">3</span>
              <span className="cstat-l">Étapes de réservation</span>
            </div>
          </div>
        </div>
        <div className="wrap case-gallery reveal">
          <div className="ph" data-label="page prestations" style={{ aspectRatio: "4/3" }}></div>
          <div className="ph" data-label="prise de rendez-vous" style={{ aspectRatio: "4/3" }}></div>
        </div>
      </section>

      <hr className="divider" />

      {/* Case 3 */}
      <section className="section case" id="les-petits-liens" data-screen-label="Les Petits Liens">
        <div className="wrap case-head reveal">
          <div>
            <span className="mono-num">03 / Micro-crèche</span>
            <h2 className="display">Les Petits Liens</h2>
          </div>
          <Link href="/contact" className="link-underline">
            Un projet similaire ? →
          </Link>
        </div>
        <div className="wrap case-hero-ph reveal">
          <div
            className="ph"
            data-label="Les Petits Liens — page d'accueil"
            data-parallax="-.02"
            style={{ aspectRatio: "16/8" }}
          ></div>
        </div>
        <div className="wrap case-body">
          <div className="case-text reveal">
            <p>
              Site vitrine pour une micro-crèche : présentation du projet pédagogique, de
              l&apos;équipe et des informations pratiques pour rassurer les parents et faciliter le
              premier contact.
            </p>
            <div className="case-tags">
              <span className="chip">Vitrine</span>
              <span className="chip">Pédagogie</span>
              <span className="chip">Infos pratiques</span>
              <span className="chip">Accessibilité</span>
            </div>
          </div>
          <div className="case-stats reveal reveal-delay-1">
            <div className="cstat">
              <span className="cstat-n display">100</span>
              <span className="cstat-l">Accessibilité</span>
            </div>
            <div className="cstat">
              <span className="cstat-n display">AA</span>
              <span className="cstat-l">Contraste WCAG</span>
            </div>
            <div className="cstat">
              <span className="cstat-n display">5</span>
              <span className="cstat-l">Pages clés</span>
            </div>
          </div>
        </div>
        <div className="wrap case-gallery reveal">
          <div className="ph" data-label="projet pédagogique" style={{ aspectRatio: "4/3" }}></div>
          <div className="ph" data-label="infos pratiques" style={{ aspectRatio: "4/3" }}></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap cta-band reveal">
          <h2 className="display">Votre projet, le prochain ?</h2>
          <p className="lead">
            J&apos;aborde chaque mandat avec la même exigence, qu&apos;il soit test ou réel.
            Racontez-moi le vôtre.
          </p>
          <Link href="/contact" className="btn btn-primary magnetic" data-strength=".2">
            <span className="btn-label">
              Parler de mon projet <span className="arrow">→</span>
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
