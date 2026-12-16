import { resolveLang } from '@/lib/seo';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default async function TermsPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = resolveLang((await params).lang);
  return (
    <>
      <Navbar />
      <main id="main-content" className="legal-page" lang={lang} dir={lang === "he" ? "rtl" : "ltr"}>
        <div className="legal-inner">
          {lang === "he" ? <HebrewText /> : lang === "fr" ? <FrenchText /> : <EnglishText />}
        </div>
      </main>
      <Footer />
    </>
  );
}

function EnglishText() {
  return (
    <>
      <h1>Terms of Service</h1>
      <p className="legal-updated">Last updated: December 15, 2026</p>

      <p>These Terms of Service (&quot;Terms&quot;) govern your use of the Foody platform, including the Foody POS application, Foody web ordering, and related services (collectively, the &quot;Service&quot;) operated by Foody (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;).</p>

      <h2>1. Acceptance of Terms</h2>
      <p>By accessing or using the Service, you agree to be bound by these Terms. If you do not agree to these Terms, you may not use the Service.</p>

      <h2>2. Description of Service</h2>
      <p>Foody provides a point-of-sale (POS) system and digital ordering platform for restaurants and food service businesses. The Service includes:</p>
      <ul>
        <li>iPad-based POS for managing orders, tables, and payments.</li>
        <li>Web-based QR ordering for restaurant guests.</li>
        <li>Dashboard for analytics and business management.</li>
        <li>Payment processing via third-party providers.</li>
      </ul>

      <h2>3. Account Registration</h2>
      <p>To use certain features of the Service, you must create an account. You agree to:</p>
      <ul>
        <li>Provide accurate and complete information.</li>
        <li>Keep your account credentials secure.</li>
        <li>Notify us immediately of any unauthorized use of your account.</li>
        <li>Be responsible for all activity under your account.</li>
      </ul>

      <h2>4. Subscription and Payments</h2>
      <ul>
        <li>Foody offers monthly software subscription plans, priced per establishment excluding VAT. Launch subscription prices listed on our pricing page are fixed for the first 12 months; subsequent changes require prior notice. New software subscriptions include setup and training at no extra charge. Hardware, payment services and usage charges remain separate.</li>
        <li>Subscription fees are billed monthly in advance.</li>
        <li>Payment processing fees are separate and charged per transaction by the payment provider.</li>
        <li>You may cancel your software subscription with 30 days’ notice. No refunds are provided for partial billing periods. Hardware and payment provider agreements have their own terms.</li>
      </ul>

      <h2>5. Acceptable Use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Use the Service for any unlawful purpose.</li>
        <li>Attempt to gain unauthorized access to any part of the Service.</li>
        <li>Interfere with or disrupt the Service or its infrastructure.</li>
        <li>Reverse engineer, decompile, or disassemble any part of the Service.</li>
        <li>Use the Service to transmit harmful or malicious content.</li>
      </ul>

      <h2>6. Intellectual Property</h2>
      <p>All content, features, and functionality of the Service are owned by Foody and protected by applicable intellectual property laws. You may not copy, modify, distribute, or create derivative works without our written permission.</p>

      <h2>7. Data and Privacy</h2>
      <p>Your use of the Service is also governed by our <Link href="/en/privacy">Privacy Policy</Link>. By using the Service, you consent to the collection and use of your data as described therein.</p>

      <h2>8. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, Foody shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the Service.</p>

      <h2>9. Service Availability</h2>
      <p>We strive to maintain high availability but do not guarantee uninterrupted access. We may perform maintenance or updates that temporarily affect the Service. We will provide notice when possible.</p>

      <h2>10. Termination</h2>
      <p>We may suspend or terminate your account if you violate these Terms. Upon termination, your right to use the Service ceases immediately. We may retain your data as required by law or for legitimate business purposes.</p>

      <h2>11. Changes to Terms</h2>
      <p>We may update these Terms from time to time. Material changes will be communicated via email or through the Service. Continued use of the Service after changes constitutes acceptance of the updated Terms.</p>

      <h2>12. Governing Law</h2>
      <p>These Terms are governed by and construed in accordance with the laws of the State of Israel, without regard to conflict of law principles.</p>

      <h2>13. Contact Us</h2>
      <p>If you have questions about these Terms, please contact us at:</p>
      <p><strong>Email:</strong> <a href="mailto:support@foody-pos.co.il">support@foody-pos.co.il</a></p>
      <p><strong>Website:</strong> <a href="https://foody-pos.co.il">foody-pos.co.il</a></p>
    </>
  );
}

function HebrewText() {
  return (
    <>
      <h1>תנאי השימוש</h1>
      <p className="legal-updated">עדכון אחרון ב־15 בדצמבר 2026</p>

      <p>תנאי שימוש אלה (״התנאים״) מסדירים את השימוש שלכם בפלטפורמה של Foody, הכוללת את יישומון Foody POS, את שירות ההזמנות המקוון של Foody ואת השירותים הנלווים (יחד, ״השירות״). Foody (״אנחנו״, ״שלנו״ או ״אותנו״) מפעילה את השירות.</p>

      <h2>1. הסכמה לתנאים</h2>
      <p>בכניסה לשירות או בשימוש בו אתם מסכימים להיות כפופים לתנאים אלה. אם אינכם מסכימים לתנאים, אינכם רשאים להשתמש בשירות.</p>

      <h2>2. תיאור השירות</h2>
      <p>Foody מספקת מערכת קופה ופלטפורמה להזמנות דיגיטליות למסעדות ולעסקי הסעדה. השירות כולל את הרכיבים הבאים.</p>
      <ul>
        <li>קופה מבוססת iPad לניהול הזמנות, שולחנות ותשלומים.</li>
        <li>הזמנות דרך הדפדפן בסריקת קוד QR עבור סועדי המסעדה.</li>
        <li>לוח בקרה לניתוח נתונים ולניהול העסק.</li>
        <li>עיבוד תשלומים באמצעות ספקים חיצוניים.</li>
      </ul>

      <h2>3. פתיחת חשבון</h2>
      <p>כדי להשתמש בחלק מתכונות השירות עליכם לפתוח חשבון. בפתיחת החשבון אתם מתחייבים לדברים הבאים.</p>
      <ul>
        <li>למסור מידע מדויק ומלא.</li>
        <li>לשמור על אבטחת פרטי הכניסה לחשבון.</li>
        <li>להודיע לנו מיד על כל שימוש בלתי מורשה בחשבון.</li>
        <li>לשאת באחריות לכל פעילות המתבצעת בחשבון שלכם.</li>
      </ul>

      <h2>4. מנוי ותשלומים</h2>
      <ul>
        <li>Foody מציעה מנויים חודשיים לתוכנה בתמחור לכל סניף, לפני מע״מ. מחירי ההשקה המופיעים בדף המחירים שלנו קבועים ל־12 החודשים הראשונים. כל שינוי לאחר מכן מחייב הודעה מראש. מנויים חדשים לתוכנה כוללים הקמה והדרכה ללא תשלום נוסף. ציוד, שירותי תשלום וחיובים לפי שימוש מתומחרים בנפרד.</li>
        <li>דמי המנוי נגבים מדי חודש מראש.</li>
        <li>ספק התשלומים גובה עמלת עיבוד נפרדת לכל עסקה.</li>
        <li>ניתן לבטל את המנוי לתוכנה בהודעה מוקדמת של 30 יום. לא יינתן החזר עבור חלק מתקופת חיוב. להסכמי הציוד ולהסכמים עם ספקי התשלום תנאים משלהם.</li>
      </ul>

      <h2>5. שימוש מותר</h2>
      <p>אתם מתחייבים להימנע מהפעולות הבאות.</p>
      <ul>
        <li>שימוש בשירות למטרה בלתי חוקית.</li>
        <li>ניסיון לקבל גישה ללא הרשאה לחלק כלשהו של השירות.</li>
        <li>הפרעה או שיבוש של השירות או התשתית שלו.</li>
        <li>ביצוע הנדסה לאחור, הידור לאחור או פירוק של חלק כלשהו בשירות.</li>
        <li>שימוש בשירות להעברת תוכן מזיק או זדוני.</li>
      </ul>

      <h2>6. קניין רוחני</h2>
      <p>כל התכנים, התכונות והפונקציות של השירות הם בבעלות Foody ומוגנים בדיני הקניין הרוחני החלים. אין להעתיק, לשנות, להפיץ או ליצור יצירות נגזרות ללא אישורנו בכתב.</p>

      <h2>7. מידע ופרטיות</h2>
      <p>גם <Link href="/he/privacy">מדיניות הפרטיות</Link> שלנו חלה על השימוש בשירות. בשימוש בשירות אתם מסכימים לאיסוף המידע שלכם ולשימוש בו כמפורט במדיניות.</p>

      <h2>8. הגבלת אחריות</h2>
      <p>במידה המרבית המותרת על פי דין, Foody לא תישא באחריות לנזקים עקיפים, נלווים, מיוחדים, תוצאתיים או עונשיים הנובעים משימושכם בשירות או מחוסר יכולתכם להשתמש בו.</p>

      <h2>9. זמינות השירות</h2>
      <p>אנחנו שואפים לשמור על זמינות גבוהה אך איננו מתחייבים לגישה רציפה. פעולות תחזוקה או עדכונים עשויים להשפיע זמנית על השירות. נודיע על כך מראש ככל שניתן.</p>

      <h2>10. השעיה וסיום</h2>
      <p>אם תפרו תנאים אלה, נוכל להשעות או לסגור את החשבון שלכם. עם סגירת החשבון תפקע מיד זכותכם להשתמש בשירות. אנו רשאים לשמור את המידע שלכם כנדרש על פי דין או למטרות עסקיות לגיטימיות.</p>

      <h2>11. שינויים בתנאים</h2>
      <p>אנחנו רשאים לעדכן את התנאים מעת לעת. נודיע על שינויים מהותיים בדוא״ל או דרך השירות. המשך השימוש בשירות לאחר השינויים מהווה הסכמה לתנאים המעודכנים.</p>

      <h2>12. הדין החל</h2>
      <p>על התנאים חלים דיני מדינת ישראל והם יפורשו לפיהם, ללא התחשבות בכללי ברירת הדין.</p>

      <h2>13. יצירת קשר</h2>
      <p>לשאלות בנוגע לתנאים ניתן לפנות אלינו בפרטי הקשר הבאים.</p>
      <p><strong>דוא״ל</strong> <a dir="ltr" href="mailto:support@foody-pos.co.il">support@foody-pos.co.il</a></p>
      <p><strong>אתר</strong> <a dir="ltr" href="https://foody-pos.co.il">foody-pos.co.il</a></p>
    </>
  );
}

function FrenchText() {
  return (
    <>
      <h1>Conditions d’utilisation</h1>
      <p className="legal-updated">Dernière mise à jour le 15 décembre 2026</p>

      <p>Les présentes conditions d’utilisation (les « Conditions ») régissent votre utilisation de la plateforme Foody, qui comprend l’application Foody POS, la commande en ligne Foody et les services associés (ensemble, le « Service »). Foody (« nous », « notre » ou « nos ») exploite ce Service.</p>

      <h2>1. Acceptation des Conditions</h2>
      <p>En accédant au Service ou en l’utilisant, vous acceptez d’être lié par ces Conditions. Si vous les refusez, vous ne pouvez pas utiliser le Service.</p>

      <h2>2. Description du Service</h2>
      <p>Foody propose aux restaurants et aux professionnels de la restauration un système de caisse et une plateforme de commande numérique. Le Service comprend les éléments suivants.</p>
      <ul>
        <li>Une caisse sur iPad pour gérer les commandes, les tables et les paiements.</li>
        <li>La commande sur le Web par code QR pour les clients du restaurant.</li>
        <li>Un tableau de bord pour l’analyse des données et la gestion de l’activité.</li>
        <li>Le traitement des paiements par des prestataires tiers.</li>
      </ul>

      <h2>3. Création d’un compte</h2>
      <p>Vous devez créer un compte pour utiliser certaines fonctionnalités du Service. Vous prenez les engagements suivants.</p>
      <ul>
        <li>Fournir des informations exactes et complètes.</li>
        <li>Protéger vos identifiants de connexion.</li>
        <li>Nous signaler immédiatement toute utilisation non autorisée de votre compte.</li>
        <li>Assumer la responsabilité de toute activité effectuée depuis votre compte.</li>
      </ul>

      <h2>4. Abonnement et paiements</h2>
      <ul>
        <li>Foody propose des abonnements mensuels au logiciel, facturés par établissement et hors TVA. Les tarifs de lancement indiqués sur notre page Tarifs sont fixes pendant les 12 premiers mois. Toute modification ultérieure exige un préavis. Les nouveaux abonnements logiciels incluent la mise en service et la formation sans frais supplémentaires. Le matériel, les services de paiement et les frais liés à l’utilisation restent facturés séparément.</li>
        <li>L’abonnement est facturé chaque mois à l’avance.</li>
        <li>Le prestataire de paiement facture séparément des frais de traitement pour chaque transaction.</li>
        <li>Vous pouvez résilier votre abonnement au logiciel avec un préavis de 30 jours. Les périodes de facturation entamées ne donnent lieu à aucun remboursement partiel. Les contrats relatifs au matériel et aux prestataires de paiement ont leurs propres conditions.</li>
      </ul>

      <h2>5. Utilisation autorisée</h2>
      <p>Vous vous engagez à vous abstenir des actes suivants.</p>
      <ul>
        <li>Utiliser le Service à des fins illicites.</li>
        <li>Tenter d’accéder sans autorisation à une partie quelconque du Service.</li>
        <li>Perturber ou entraver le Service ou son infrastructure.</li>
        <li>Procéder à l’ingénierie inverse, à la décompilation ou au désassemblage de tout ou partie du Service.</li>
        <li>Utiliser le Service pour transmettre des contenus nuisibles ou malveillants.</li>
      </ul>

      <h2>6. Propriété intellectuelle</h2>
      <p>Tous les contenus et toutes les fonctionnalités du Service appartiennent à Foody et sont protégés par les lois applicables en matière de propriété intellectuelle. Toute copie, modification, distribution ou création d’œuvres dérivées nécessite notre autorisation écrite.</p>

      <h2>7. Données et confidentialité</h2>
      <p>Notre <Link href="/fr/privacy">politique de confidentialité</Link> régit également votre utilisation du Service. En utilisant le Service, vous consentez à la collecte et à l’utilisation de vos données dans les conditions qui y sont décrites.</p>

      <h2>8. Limitation de responsabilité</h2>
      <p>Dans toute la mesure permise par la loi, Foody décline toute responsabilité pour les dommages indirects, accessoires, spéciaux, consécutifs ou punitifs résultant de votre utilisation du Service ou de votre incapacité à l’utiliser.</p>

      <h2>9. Disponibilité du Service</h2>
      <p>Nous nous efforçons de maintenir une disponibilité élevée sans garantir un accès ininterrompu. Des opérations de maintenance ou des mises à jour peuvent affecter temporairement le Service. Nous vous en informerons dans la mesure du possible.</p>

      <h2>10. Suspension et résiliation</h2>
      <p>En cas de violation de ces Conditions, nous pouvons suspendre ou fermer votre compte. Sa fermeture met immédiatement fin à votre droit d’utiliser le Service. Nous pouvons conserver vos données si la loi l’exige ou à des fins commerciales légitimes.</p>

      <h2>11. Modification des Conditions</h2>
      <p>Nous pouvons mettre à jour ces Conditions périodiquement. Nous vous communiquerons toute modification importante par e-mail ou par le Service. En continuant à utiliser le Service après ces changements, vous acceptez les Conditions mises à jour.</p>

      <h2>12. Droit applicable</h2>
      <p>Les lois de l’État d’Israël régissent les présentes Conditions et leur interprétation, sans application des principes de conflit de lois.</p>

      <h2>13. Nous contacter</h2>
      <p>Pour toute question sur ces Conditions, vous pouvez nous contacter aux coordonnées suivantes.</p>
      <p><strong>E-mail</strong> <a dir="ltr" href="mailto:support@foody-pos.co.il">support@foody-pos.co.il</a></p>
      <p><strong>Site Internet</strong> <a dir="ltr" href="https://foody-pos.co.il">foody-pos.co.il</a></p>
    </>
  );
}
