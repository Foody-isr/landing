"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { marketing } from "@/lib/marketing/content";
import type { Lang } from "@/lib/seo";
import Icon from "./Icon";
import { recordDemoSubmission } from "@/lib/marketing/measurement";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
type ContactCopy = (typeof marketing)["en"]["contact"];

/** Accessible lead form using the existing public contact API contract. */
export default function ContactForm({
  lang,
  copy: t,
  selected,
  offers,
}: {
  lang: Lang;
  copy: ContactCopy;
  selected: string;
  offers: { id: string; name: string }[];
}) {
  const router = useRouter();
  const v = {
    he: {
      name: "שם מלא",
      choice: "מה תרצו לראות בהדגמה?",
      any: "אשמח לעזרה בבחירה",
      extra: "פרטים נוספים (לא חובה)",
      phone: "הזינו מספר טלפון תקין",
    },
    fr: {
      name: "Nom et prénom",
      choice: "Que souhaitez-vous découvrir ?",
      any: "J’ai besoin de conseils",
      extra: "Ajouter des précisions (facultatif)",
      phone: "Indiquez un numéro de téléphone valide.",
    },
    en: {
      name: "Full name",
      choice: "What would you like to see?",
      any: "Help me choose",
      extra: "Add more details (optional)",
      phone: "Enter a valid phone number.",
    },
  }[lang];
  const [submitting, setSubmitting] = useState(false);
  const pending = useRef(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    for (const field of Array.from(
      form.querySelectorAll<HTMLInputElement>("input[required]"),
    )) {
      if (!field.value.trim()) {
        field.value = "";
        field.reportValidity();
        return;
      }
    }
    const phone = form.querySelector<HTMLInputElement>('input[name="phone"]')!;
    const digits = phone.value.replace(/[^0-9]/g, "").length;
    phone.setCustomValidity(
      digits >= 7 &&
        digits <= 15 &&
        /^\+?[0-9][0-9 ()-]*[0-9]$/.test(phone.value.trim())
        ? ""
        : v.phone,
    );
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) || "").trim();
    const body = {
      first_name: value("first_name"),
      offer: value("offer"),
      language: lang,
      email: value("email"),
      phone: value("phone"),
      business_name: value("business_name"),
      sector: value("sector"),
      monthly_orders: value("monthly_orders"),
    };
    pending.current = true;
    setSubmitting(true);
    setStatus(null);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(`${API_URL}/api/v1/public/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Contact request rejected");
      const result: { ok?: boolean } = await response.json();
      if (result.ok !== true) throw new Error("Contact request not confirmed");
      setStatus("success");
      form.reset();
      recordDemoSubmission(lang);
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeout);
      pending.current = false;
      setSubmitting(false);
    }
  }
  return (
    <form className="lead-form" onSubmit={submit} aria-busy={submitting}>
      <label className="lead-selection">
        {v.choice}
        <select
          defaultValue={selected}
          key={selected}
          name="offer"
          onChange={(event) => {
            const next = event.currentTarget.value;
            router.replace(
              "/" +
                lang +
                "/contact" +
                (next ? "?offer=" + encodeURIComponent(next) : ""),
              { scroll: false },
            );
          }}
        >
          <option value="">{v.any}</option>
          {offers.map((o) => (
            <option dir="auto" key={o.id} value={o.id}>
              {o.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        {v.name} <span>*</span>
        <input name="first_name" autoComplete="name" required maxLength={80} />
      </label>
      <label>
        {t.business} <span>*</span>
        <input
          name="business_name"
          required
          autoComplete="organization"
          maxLength={160}
        />
      </label>
      <label>
        {t.phone} <span>*</span>
        <input
          dir="ltr"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          maxLength={32}
          minLength={7}
          onChange={(e) => e.currentTarget.setCustomValidity("")}
        />
      </label>
      <details className="lead-more">
        <summary>{v.extra}</summary>
        <label>
          {t.email}
          <input
            name="email"
            dir="ltr"
            type="email"
            autoComplete="email"
            maxLength={254}
            onInvalid={(e) => {
              const d = e.currentTarget.closest("details");
              if (d) d.open = true;
            }}
          />
        </label>
        <label>
          {t.sector}
          <select name="sector" defaultValue="">
            <option value="">{t.select}</option>
            {t.sectors.map((label, i) => (
              <option
                key={label}
                value={
                  ["Restaurant or café", "Restaurant group", "Retail", "Other"][
                    i
                  ]
                }
              >
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t.volume}
          <select name="monthly_orders" defaultValue="">
            <option value="">{t.optional}</option>
            {t.volumes.map((label, i) => (
              <option
                key={label}
                value={
                  [
                    "Under 500",
                    "500–1,000",
                    "1,000–3,000",
                    "Over 3,000",
                    "Opening soon",
                  ][i]
                }
              >
                {label}
              </option>
            ))}
          </select>
        </label>
      </details>
      <p className="form-consent">
        <Link href={`/${lang}/privacy`}>{t.consent}</Link>
      </p>
      <button
        className="button button-dark form-submit"
        type="submit"
        disabled={submitting}
      >
        {submitting ? t.sending : t.submit}
        <Icon name="arrow" className="directional" />
      </button>
      <div aria-live="polite" aria-atomic="true">
        {status && (
          <div className={`form-feedback ${status}`}>
            {status === "success" ? (
              t.success
            ) : (
              <>
                {t.error}{" "}
                <a href="mailto:mickael@foody-pos.co.il">
                  mickael@foody-pos.co.il
                </a>
              </>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
