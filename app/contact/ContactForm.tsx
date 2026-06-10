"use client";

import { useState } from "react";
import Link from "next/link";

const PROJECT_TYPES = [
  { val: "creation", label: "Création" },
  { val: "refonte", label: "Refonte" },
  { val: "ecommerce", label: "E-commerce" },
  { val: "seo", label: "SEO" },
  { val: "autre", label: "Autre" },
];

const BUDGET_MIN = 500;
const BUDGET_MAX = 6000;

const fmtBudget = (v: number) =>
  v >= BUDGET_MAX ? "6 000€ +" : Number(v).toLocaleString("fr-FR") + "€";

type FieldId = "name" | "email" | "message";

export default function ContactForm() {
  const [values, setValues] = useState<Record<FieldId, string>>({
    name: "",
    email: "",
    message: "",
  });
  const [invalid, setInvalid] = useState<Record<FieldId, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [budget, setBudget] = useState(1700);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = (id: FieldId, value: string) => {
    const ok =
      id === "email"
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        : value.trim().length > 1;
    return ok;
  };

  const onBlur = (id: FieldId) => {
    setInvalid((prev) => ({ ...prev, [id]: !validate(id, values[id]) }));
  };

  const onChange = (id: FieldId, value: string) => {
    setValues((prev) => ({ ...prev, [id]: value }));
    setInvalid((prev) => (prev[id] ? { ...prev, [id]: !validate(id, value) } : prev));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = {
      name: !validate("name", values.name),
      email: !validate("email", values.email),
      message: !validate("message", values.message),
    };
    setInvalid(next);
    if (next.name || next.email || next.message) return;

    setSubmitting(true);
    setTimeout(() => {
      setSent(true);
    }, 800);
  };

  const budgetPercent = ((budget - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100;

  if (sent) {
    return (
      <div className="contact-right reveal reveal-delay-1">
        <div className="form-success show">
          <div className="success-mark">✓</div>
          <h3 className="display">Message envoyé&nbsp;!</h3>
          <p>Merci. Je reviens vers vous sous 24h avec une première piste. À très vite.</p>
          <Link href="/" className="link-underline">
            Retour à l&apos;accueil →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-right reveal reveal-delay-1">
      <form className="form" onSubmit={onSubmit} noValidate>
        <div className={`field${invalid.name ? " invalid" : ""}`}>
          <label htmlFor="name">Votre nom</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Jean Dupont"
            value={values.name}
            onChange={(e) => onChange("name", e.target.value)}
            onBlur={() => onBlur("name")}
            required
          />
          <span className="err">Indiquez votre nom.</span>
        </div>
        <div className={`field${invalid.email ? " invalid" : ""}`}>
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="jean@exemple.fr"
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
            onBlur={() => onBlur("email")}
            required
          />
          <span className="err">Indiquez un e-mail valide.</span>
        </div>

        <div className="field">
          <label>Type de projet</label>
          <div className="chips-select">
            {PROJECT_TYPES.map((t) => (
              <button
                key={t.val}
                type="button"
                className={`chip select-chip${selectedTypes.includes(t.val) ? " on" : ""}`}
                onClick={() =>
                  setSelectedTypes((prev) =>
                    prev.includes(t.val)
                      ? prev.filter((v) => v !== t.val)
                      : [...prev, t.val]
                  )
                }
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="budget">Budget approximatif</label>
          <div className="range-wrap">
            <input
              type="range"
              id="budget"
              min={BUDGET_MIN}
              max={BUDGET_MAX}
              step={100}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              style={{ "--p": `${budgetPercent}%` } as React.CSSProperties}
            />
            <output className="mono-num">{fmtBudget(budget)}</output>
          </div>
        </div>

        <div className={`field${invalid.message ? " invalid" : ""}`}>
          <label htmlFor="message">Votre projet en quelques mots</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Je suis artisan boulanger et je voudrais un site pour présenter ma boutique et mes produits…"
            value={values.message}
            onChange={(e) => onChange("message", e.target.value)}
            onBlur={() => onBlur("message")}
            required
          ></textarea>
          <span className="err">Dites-m&apos;en un peu plus.</span>
        </div>

        <button
          type="submit"
          className="btn btn-primary magnetic"
          data-strength=".18"
          style={{ width: "100%", justifyContent: "center" }}
        >
          <span className="btn-label">
            {submitting ? (
              "Envoi…"
            ) : (
              <>
                Envoyer ma demande <span className="arrow">→</span>
              </>
            )}
          </span>
        </button>
        <p className="form-note mono-num">
          Aucun engagement. Vos infos restent confidentielles.
        </p>
      </form>
    </div>
  );
}
