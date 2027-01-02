"use client";

import { useState, type FormEvent } from "react";
import type { Lang } from "@/lib/seo";

const copy = {
  fr: {title:"Créer mon espace", name:"Nom du restaurant", email:"E-mail du propriétaire", send:"Recevoir mon invitation", wait:"Envoi en cours…", sent:"Consulte ta boîte mail", detail:"Pour un nouvel espace, ouvre l’invitation envoyée par Foody. Si tu as déjà un compte, connecte-toi ci-dessous.", fail:"Envoi impossible. Vérifie les champs et réessaie dans quelques minutes."},
  en: {title:"Create my workspace", name:"Restaurant name", email:"Owner email", send:"Send my invitation", wait:"Sending…", sent:"Check your email", detail:"For a new account, open the invitation from Foody. If you already have an account, sign in below.", fail:"Could not submit. Check your details and try again in a few minutes."},
  he: {title:"יצירת חשבון למסעדה", name:"שם המסעדה", email:"המייל של בעל העסק", send:"שלחו לי הזמנה", wait:"שולחים…", sent:"בדקו את תיבת המייל", detail:"לחשבון חדש, פתחו את ההזמנה מ־Foody. אם כבר יש לכם חשבון, היכנסו דרך הקישור למטה.", fail:"השליחה נכשלה. בדקו את הפרטים ונסו שוב בעוד כמה דקות."},
};

/** Requests an invitation without collecting credentials or exposing account membership. */
export default function TrialForm({lang, api}: {lang: Lang; api: string}) {
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"failed">("idle");
  const t = copy[lang];
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const result = await fetch(`${api}/api/v1/auth/foody-trial`, {
        method: "POST", credentials: "omit", headers: {"Content-Type":"application/json"},
        body: JSON.stringify({email: String(data.get("email")).trim(), restaurant: String(data.get("restaurant")).trim(), locale: lang}),
        signal: AbortSignal.timeout(15000),
      });
      setStatus(result.status === 202 ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }
  if (status === "sent") return <div role="status"><h2>{t.sent}</h2><p>{t.detail}</p></div>;
  return <form onSubmit={submit}>
    <h2>{t.title}</h2>
    <label>{t.name}<input name="restaurant" maxLength={100} autoComplete="organization" dir="auto" required /></label>
    <label>{t.email}<input name="email" type="email" maxLength={254} autoComplete="email" dir="ltr" required /></label>
    {status === "failed" && <p role="alert">{t.fail}</p>}
    <button type="submit" disabled={status === "sending"} className="button button-dark">{status === "sending" ? t.wait : t.send}</button>
  </form>;
}
