import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — Eurekadev",
  description:
    "Parlez-moi de votre projet. Réponse sous 24h avec une première piste, gratuitement et sans jargon.",
};

export default function Contact() {
  return (
    <main>
      <section className="contact-wrap" data-screen-label="Contact">
        <div className="wrap contact-grid">
          {/* Left: intro + info */}
          <div className="contact-left">
            <span className="eyebrow reveal">Contact</span>
            <h1 className="display contact-title">
              <span className="line-mask d1">
                <span>Parlez-moi de</span>
              </span>
              <span className="line-mask d2">
                <span>
                  votre <em className="accent-text">projet.</em>
                </span>
              </span>
            </h1>
            <p className="lead reveal reveal-delay-2">
              Expliquez en deux minutes ce que vous faites. Je vous réponds sous 24h avec une
              première piste de solution — gratuitement et sans jargon.
            </p>

            <div className="contact-info reveal reveal-delay-3">
              <div className="ci-item">
                <span className="ci-lab mono-num">E-mail</span>
                <a href="mailto:hello@eurekadev.fr" className="link-underline">
                  hello@eurekadev.fr
                </a>
              </div>
              <div className="ci-item">
                <span className="ci-lab mono-num">Zone</span>
                <span>Bourgogne-Franche-Comté · Paris · à distance</span>
              </div>
              <div className="ci-item">
                <span className="ci-lab mono-num">Réponse</span>
                <span>Sous 24h ouvrées</span>
              </div>
            </div>
          </div>

          {/* Right: form (interactive) */}
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
