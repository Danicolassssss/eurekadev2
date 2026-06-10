import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services — Eurekadev",
  description:
    "Création de site, refonte, SEO et maintenance. Des prestations claires pour artisans, indépendants et TPE/PME.",
};

export default function Services() {
  return (
    <main>
      {/* Page hero */}
      <header className="page-hero" data-screen-label="Services — hero">
        <div className="wrap">
          <span className="eyebrow reveal">Services</span>
          <h1 className="display page-title">
            <span className="line-mask d1">
              <span>Tout ce qu&apos;il faut</span>
            </span>
            <span className="line-mask d2">
              <span>
                pour <em className="accent-text">exister</em> en ligne.
              </span>
            </span>
          </h1>
          <p className="lead reveal reveal-delay-2">
            De la première maquette à la maintenance du quotidien : un accompagnement complet,
            sans agence ni sous-traitance. Vous parlez à la personne qui code.
          </p>
        </div>
      </header>

      {/* Service blocks */}
      <section className="section svc-detail" id="creation" data-screen-label="Création">
        <div className="wrap svc-block reveal">
          <div className="svc-side">
            <span className="mono-num">01</span>
            <h2 className="display">Création de site web</h2>
            <p className="lead">
              Un site neuf, pensé pour votre métier et vos clients. Rapide, lisible, mobile-first
              et prêt à être trouvé sur Google.
            </p>
            <ul className="svc-tags">
              <li className="chip">Site vitrine</li>
              <li className="chip">Landing page</li>
              <li className="chip">E-commerce léger</li>
              <li className="chip">Prise de RDV</li>
            </ul>
            <Link href="/contact" className="link-underline">
              Discuter d&apos;une création →
            </Link>
          </div>
          <div className="svc-visual">
            <div className="ph" data-label="maquette desktop" style={{ aspectRatio: "4/3" }}></div>
            <div
              className="ph"
              data-label="maquette mobile"
              style={{ aspectRatio: "3/4", marginTop: "36px" }}
            ></div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section className="section svc-detail" id="refonte" data-screen-label="Refonte">
        <div className="wrap svc-block reveal reverse">
          <div className="svc-side">
            <span className="mono-num">02</span>
            <h2 className="display">Refonte de site</h2>
            <p className="lead">
              Votre site existe mais il vieillit, rame ou ne convertit plus. On le modernise sans
              tout casser : design, structure, vitesse, mobile.
            </p>
            <ul className="svc-tags">
              <li className="chip">Nouveau design</li>
              <li className="chip">Mobile-first</li>
              <li className="chip">Nettoyage technique</li>
              <li className="chip">Migration</li>
            </ul>
            <Link href="/contact" className="link-underline">
              Auditer mon site actuel →
            </Link>
          </div>
          <div className="svc-visual ba">
            <div
              className="ph"
              data-label="avant — site existant"
              style={{ aspectRatio: "16/10" }}
            ></div>
            <div
              className="ph ba-after"
              data-label="après — refonte"
              style={{ aspectRatio: "16/10" }}
            ></div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section className="section svc-detail" id="seo" data-screen-label="SEO">
        <div className="wrap svc-block reveal">
          <div className="svc-side">
            <span className="mono-num">03</span>
            <h2 className="display">SEO &amp; contenu</h2>
            <p className="lead">
              Être en ligne ne sert à rien si personne ne vous trouve. Audit, optimisation
              technique, structure des pages et contenu travaillé pour Google.
            </p>
            <ul className="svc-tags">
              <li className="chip">Audit technique</li>
              <li className="chip">Mots-clés locaux</li>
              <li className="chip">Structure &amp; balises</li>
              <li className="chip">Rédaction</li>
            </ul>
            <Link href="/contact" className="link-underline">
              Améliorer mon référencement →
            </Link>
          </div>
          <div className="svc-visual">
            <div className="seo-card">
              <div className="seo-row">
                <span>Performance</span>
                <span className="mono-num">98</span>
              </div>
              <div className="seo-bar">
                <i style={{ width: "98%" }}></i>
              </div>
              <div className="seo-row">
                <span>Accessibilité</span>
                <span className="mono-num">100</span>
              </div>
              <div className="seo-bar">
                <i style={{ width: "100%" }}></i>
              </div>
              <div className="seo-row">
                <span>SEO</span>
                <span className="mono-num">100</span>
              </div>
              <div className="seo-bar">
                <i style={{ width: "100%" }}></i>
              </div>
              <div className="seo-row">
                <span>Bonnes pratiques</span>
                <span className="mono-num">96</span>
              </div>
              <div className="seo-bar">
                <i style={{ width: "96%" }}></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section className="section svc-detail" id="maintenance" data-screen-label="Maintenance">
        <div className="wrap svc-block reveal reverse">
          <div className="svc-side">
            <span className="mono-num">04</span>
            <h2 className="display">Maintenance</h2>
            <p className="lead">
              Un site, ça s&apos;entretient. Mises à jour, sauvegardes, sécurité et petites
              évolutions régulières — pour dormir tranquille.
            </p>
            <ul className="svc-tags">
              <li className="chip">Mises à jour</li>
              <li className="chip">Sauvegardes</li>
              <li className="chip">Sécurité</li>
              <li className="chip">Évolutions</li>
            </ul>
            <Link href="/tarifs" className="link-underline">
              Voir les forfaits maintenance →
            </Link>
          </div>
          <div className="svc-visual">
            <div className="maint-list">
              <div className="maint-item">
                <span className="dot-ok"></span>Sauvegarde automatique — quotidienne
              </div>
              <div className="maint-item">
                <span className="dot-ok"></span>Mises à jour de sécurité — appliquées
              </div>
              <div className="maint-item">
                <span className="dot-ok"></span>Disponibilité — 99,9%
              </div>
              <div className="maint-item">
                <span className="dot-ok"></span>Temps de réponse support — &lt; 48h
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="wrap cta-band reveal">
          <h2 className="display">Pas sûr de ce qu&apos;il vous faut ?</h2>
          <p className="lead">
            Expliquez votre activité en deux minutes, je vous réponds avec une première piste —
            gratuitement et sans jargon.
          </p>
          <Link href="/contact" className="btn btn-primary magnetic" data-strength=".2">
            <span className="btn-label">
              Décrire mon projet <span className="arrow">→</span>
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
