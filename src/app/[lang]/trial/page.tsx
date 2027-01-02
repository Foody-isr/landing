import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { resolveLang } from "@/lib/seo";
import { marketingHosts } from "@/lib/marketing/hosts";
import TrialForm from "./TrialForm";
import styles from "./trial.module.css";

const copy = {
  fr: {
    title: "14 jours pour essayer tout Foody",
    steps: [
      ["Vérifie ton e-mail", "Ouvre ton invitation pour créer ton accès propriétaire."],
      ["Active les trois modules", "Restaurant, vente en ligne et cuisine sont inclus. Indique ton numéro de fournisseur de cartes ou demande à Foody de t’aider à l’obtenir."],
      ["Choisis ton abonnement", "Avec ton accord, Verifone débite 0,01 ₪ pour vérifier ta carte. Le premier prélèvement de l’abonnement a lieu à la fin des 14 jours suivant l’activation."],
    ],
    demo: "Foody a déjà préparé ta démo ?",
    resume: "Garde ton menu et tes identifiants. Ouvre « Mon abonnement Foody » avec le compte propriétaire.",
    login: "Me connecter à Foody Admin",
  },
  en: {
    title: "Try all of Foody for 14 days",
    steps: [
      ["Verify your email", "Open your invitation to set up your owner account."],
      ["Activate all three modules", "Restaurant, online ordering and kitchen are included. Enter your card merchant number or ask Foody to help you get one."],
      ["Choose a subscription", "With your consent, Verifone charges ₪0.01 to verify your card. Your first subscription payment is due 14 days after activation."],
    ],
    demo: "Already have a demo?",
    resume: "Keep your menu and sign in as the owner. Open “My Foody subscription”.",
    login: "Sign in to Foody Admin",
  },
  he: {
    title: "14 יום להתנסות בכל Foody",
    steps: [
      ["אימות כתובת המייל", "פותחים את ההזמנה במייל ומגדירים את החשבון של בעל העסק."],
      ["הפעלת כל שלושת המודולים", "הניסיון כולל מסעדה, הזמנות אונליין ומטבח. מזינים מספר ספק אשראי או מבקשים מ־Foody עזרה בהקמת ספק."],
      ["בחירת מינוי", "לאחר אישורכם, Verifone תחייב 0.01 ₪ לאימות הכרטיס. החיוב הראשון על המינוי יתבצע בתום 14 יום מהפעלת הניסיון."],
    ],
    demo: "כבר הכנו לכם חשבון הדגמה?",
    resume: "התפריט שלכם נשמר. נכנסים עם חשבון בעל העסק ופותחים את ״המינוי שלי ב־Foody״.",
    login: "כניסה ל־Foody Admin",
  },
};

/** Welcomes new owners and sends prepared demos straight to their existing account. */
export default async function TrialPage({ params }: { params: Promise<{lang: string}> }) {
  const lang = resolveLang((await params).lang);
  const {api, admin} = await marketingHosts();
  const t = copy[lang];
  return <><Navbar />
    <main id="main-content" className={`shell ${styles.layout}`}>
      <section>
        <h1>{t.title}</h1>
        <ol>{t.steps.map(([title, detail]) => <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}</ol>
      </section>
      <section className={styles.panel}>
        <TrialForm lang={lang} api={api} />
        <div className={styles.demo}>
          <strong>{t.demo}</strong>
          <p>{t.resume}</p>
          <a href={`${admin}/login`}>{t.login}</a>
        </div>
      </section>
    </main>
    <Footer /></>;
}
