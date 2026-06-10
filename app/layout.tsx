import type { Metadata } from "next";
import { Space_Grotesk, Manrope, Space_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import SiteMotion from "./components/SiteMotion";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eurekadev.fr"),
  title: "Eurekadev — Sites web qui travaillent pour votre activité",
  description:
    "Développeur web indépendant. Création et refonte de sites rapides, SEO-friendly et faciles à gérer pour artisans, indépendants et TPE/PME.",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Eurekadev",
    title: "Eurekadev — Sites web qui travaillent pour votre activité",
    description:
      "Développeur web indépendant. Création et refonte de sites rapides, SEO-friendly et faciles à gérer pour artisans, indépendants et TPE/PME.",
    images: ["/eurekadevlogo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Gate reveal animations on html.anim so no-JS users see content. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('anim');`,
          }}
        />
      </head>
      <body>
        {/* Curtain (page transition — exit only) */}
        <div className="curtain">
          <span className="c-mark">EUREKADEV</span>
        </div>

        {/* Nav */}
        <nav className="nav">
          <Link className="brand" href="/">
            <span className="mark">E</span>eurekadev
          </Link>
          <div className="nav-links">
            <Link href="/">Accueil</Link>
            <Link href="/services">Services</Link>
            <Link href="/tarifs">Tarifs</Link>
            <Link href="/realisations">Réalisations</Link>
            <Link href="/a-propos">À propos</Link>
          </div>
          <div className="nav-cta">
            <Link href="/contact" className="btn btn-primary magnetic" data-strength=".25">
              <span className="btn-label">Démarrer un projet</span>
            </Link>
            <button className="nav-burger" aria-label="Menu">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div className="mobile-menu">
          <Link href="/">
            <span className="mi">01</span>Accueil
          </Link>
          <Link href="/services">
            <span className="mi">02</span>Services
          </Link>
          <Link href="/tarifs">
            <span className="mi">03</span>Tarifs
          </Link>
          <Link href="/realisations">
            <span className="mi">04</span>Réalisations
          </Link>
          <Link href="/a-propos">
            <span className="mi">05</span>À propos
          </Link>
          <Link href="/contact">
            <span className="mi">06</span>Contact
          </Link>
        </div>

        {children}

        {/* Footer */}
        <footer className="footer">
          <div className="wrap footer-cta">
            <span className="eyebrow no-tick reveal" style={{ justifyContent: "center" }}>
              Un projet en tête ?
            </span>
            <h2
              className="display reveal"
              style={{ fontSize: "clamp(34px,6.5vw,90px)", marginBlock: "18px 30px" }}
            >
              Expliquez en 2 minutes ce<br />
              que vous faites.
            </h2>
            <Link
              href="/contact"
              className="btn btn-primary magnetic reveal"
              data-strength=".2"
            >
              <span className="btn-label">
                Décrire mon projet <span className="arrow">→</span>
              </span>
            </Link>
          </div>
          <div className="wrap">
            <div className="footer-grid">
              <div>
                <Link className="brand" href="/" style={{ marginBottom: "18px" }}>
                  <span className="mark">E</span>eurekadev
                </Link>
                <p style={{ color: "var(--fg-dim)", maxWidth: "34ch" }}>
                  Des sites web modernes, rapides et bien référencés pour les petites
                  entreprises.
                </p>
              </div>
              <div>
                <h4>Navigation</h4>
                <ul>
                  <li>
                    <Link href="/">Accueil</Link>
                  </li>
                  <li>
                    <Link href="/services">Services</Link>
                  </li>
                  <li>
                    <Link href="/tarifs">Tarifs</Link>
                  </li>
                  <li>
                    <Link href="/realisations">Réalisations</Link>
                  </li>
                  <li>
                    <Link href="/a-propos">À propos</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4>Contact</h4>
                <ul>
                  <li>
                    <a href="mailto:hello@eurekadev.fr">hello@eurekadev.fr</a>
                  </li>
                  <li>
                    <Link href="/contact">Formulaire de contact</Link>
                  </li>
                  <li style={{ color: "var(--fg-faint)" }}>Bourgogne-Franche-Comté / Paris</li>
                </ul>
              </div>
            </div>
            <div className="footer-mega" data-parallax="-.015">
              eurekadev
            </div>
            <div className="footer-bottom">
              <span>© 2026 Eurekadev. Tous droits réservés.</span>
              <span>Conçu &amp; codé sur mesure — Next.js</span>
            </div>
          </div>
        </footer>

        <SiteMotion />
      </body>
    </html>
  );
}
