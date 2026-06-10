import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tarifs — Eurekadev",
  description:
    "Des tarifs clairs et transparents pour la création, la refonte et la maintenance de sites web.",
};

export default function Tarifs() {
  return (
    <main>
      <header className="page-hero" data-screen-label="Tarifs — hero">
        <div className="wrap">
          <span className="eyebrow reveal">Tarifs</span>
          <h1 className="display page-title">
            <span className="line-mask d1">
              <span>Clair, net,</span>
            </span>
            <span className="line-mask d2">
              <span>
                sans <em className="accent-text">mauvaise</em> surprise.
              </span>
            </span>
          </h1>
          <p className="lead reveal reveal-delay-2">
            Des prix de départ indicatifs. Chaque projet est différent : vous recevez un devis
            précis et détaillé après notre premier échange. Pas d&apos;abonnement caché, pas de
            jargon.
          </p>
        </div>
      </header>

      {/* Pricing tiers */}
      <section className="section" data-screen-label="Forfaits">
        <div className="wrap price-grid">
          <div className="price-card reveal">
            <span className="mono-num">Vitrine</span>
            <h3 className="display">Essentiel</h3>
            <p className="price-desc">
              Idéal pour se lancer : présenter votre activité et être trouvé localement.
            </p>
            <div className="price">
              <span className="price-from">à partir de</span>
              <span className="price-num display">890€</span>
            </div>
            <ul className="price-feat">
              <li>Jusqu&apos;à 5 pages</li>
              <li>Design sur mesure mobile-first</li>
              <li>Référencement local de base</li>
              <li>Formulaire de contact</li>
              <li>Mise en ligne &amp; formation</li>
            </ul>
            <Link
              href="/contact"
              className="btn btn-ghost magnetic"
              style={{ width: "100%", justifyContent: "center" }}
            >
              <span className="btn-label">Demander un devis</span>
            </Link>
          </div>

          <div className="price-card featured reveal reveal-delay-1">
            <span className="price-flag mono-num">Le plus demandé</span>
            <span className="mono-num">Pro</span>
            <h3 className="display">Sur mesure</h3>
            <p className="price-desc">
              Pour une présence complète : plus de pages, de contenu et un vrai travail SEO.
            </p>
            <div className="price">
              <span className="price-from">à partir de</span>
              <span className="price-num display">1 690€</span>
            </div>
            <ul className="price-feat">
              <li>Pages illimitées</li>
              <li>Design premium &amp; animations</li>
              <li>SEO technique avancé</li>
              <li>Prise de RDV / réservations</li>
              <li>Rédaction de contenu incluse</li>
              <li>3 mois de maintenance offerts</li>
            </ul>
            <Link
              href="/contact"
              className="btn btn-primary magnetic"
              data-strength=".2"
              style={{ width: "100%", justifyContent: "center" }}
            >
              <span className="btn-label">Demander un devis</span>
            </Link>
          </div>

          <div className="price-card reveal reveal-delay-2">
            <span className="mono-num">E-commerce</span>
            <h3 className="display">Boutique</h3>
            <p className="price-desc">
              Pour vendre en ligne : catalogue, paiement et gestion simple au quotidien.
            </p>
            <div className="price">
              <span className="price-from">à partir de</span>
              <span className="price-num display">2 490€</span>
            </div>
            <ul className="price-feat">
              <li>Catalogue produits</li>
              <li>Paiement sécurisé</li>
              <li>Gestion des commandes</li>
              <li>SEO produits &amp; catégories</li>
              <li>Formation à la gestion</li>
            </ul>
            <Link
              href="/contact"
              className="btn btn-ghost magnetic"
              style={{ width: "100%", justifyContent: "center" }}
            >
              <span className="btn-label">Demander un devis</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Maintenance */}
      <section className="section maint" data-screen-label="Maintenance">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Maintenance mensuelle</span>
            <h2 className="display">Gardez un site sain, sans y penser.</h2>
          </div>
          <div className="maint-grid">
            <div className="maint-card reveal">
              <h3 className="display">Sérénité</h3>
              <div className="price">
                <span className="price-num display">29€</span>
                <span className="price-per">/ mois</span>
              </div>
              <ul className="price-feat">
                <li>Sauvegardes automatiques</li>
                <li>Mises à jour de sécurité</li>
                <li>Surveillance disponibilité</li>
                <li>Support par e-mail</li>
              </ul>
            </div>
            <div className="maint-card reveal reveal-delay-1">
              <h3 className="display">Évolution</h3>
              <div className="price">
                <span className="price-num display">69€</span>
                <span className="price-per">/ mois</span>
              </div>
              <ul className="price-feat">
                <li>Tout « Sérénité »</li>
                <li>1h de modifications / mois</li>
                <li>Suivi SEO &amp; performance</li>
                <li>Support prioritaire &lt; 48h</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" data-screen-label="FAQ">
        <div className="wrap faq-wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Questions fréquentes</span>
            <h2 className="display">
              Les réponses
              <br />
              aux doutes courants.
            </h2>
          </div>
          <div className="faq-list">
            <details className="faq-item reveal">
              <summary>
                Combien de temps pour livrer un site ?<span className="faq-plus">+</span>
              </summary>
              <p>
                Comptez 2 à 4 semaines pour un site vitrine, davantage pour de l&apos;e-commerce.
                Tout dépend de la disponibilité du contenu et des retours.
              </p>
            </details>
            <details className="faq-item reveal">
              <summary>
                Le prix comprend-il l&apos;hébergement ?<span className="faq-plus">+</span>
              </summary>
              <p>
                L&apos;hébergement et le nom de domaine sont facturés à part (environ 5 à 15€/mois)
                et restent à votre nom. Je vous accompagne pour tout mettre en place.
              </p>
            </details>
            <details className="faq-item reveal">
              <summary>
                Puis-je modifier mon site moi-même ?<span className="faq-plus">+</span>
              </summary>
              <p>
                Oui. Selon la solution, vous disposez d&apos;une interface simple pour éditer textes
                et images. Une formation est incluse à la livraison.
              </p>
            </details>
            <details className="faq-item reveal">
              <summary>
                Et si mon projet ne rentre dans aucune offre ?<span className="faq-plus">+</span>
              </summary>
              <p>
                Ces tarifs sont indicatifs. On part toujours de votre besoin réel : je construis un
                devis sur mesure, ligne par ligne, sans surprise.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap cta-band reveal">
          <h2 className="display">Un devis précis en 24h.</h2>
          <p className="lead">
            Décrivez votre projet, je reviens vers vous avec une estimation claire et détaillée.
          </p>
          <Link href="/contact" className="btn btn-primary magnetic" data-strength=".2">
            <span className="btn-label">
              Demander mon devis <span className="arrow">→</span>
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
