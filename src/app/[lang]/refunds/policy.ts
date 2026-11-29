import type { Lang } from "@/lib/seo";

type Policy = {
  title: string;
  description: string;
  versionLabel: string;
  applicability: string;
  existing: string;
  terms: string;
  contact: string;
  instructions: string;
  confidentiality: string;
  sections: { id: string; title: string; paragraphs: string[] }[];
};

export const POLICY_VERSION = "B2B-2026-11-19";

/** Commercial terms for establishments whose accepted offer incorporates this version. */
export const policy: Record<Lang, Policy> = {
  fr: {
    title: "Résiliation, retours et remboursements",
    description: "Comment résilier un abonnement Foody professionnel, retourner du matériel ou demander la correction d’un débit.",
    versionLabel: "Version",
    applicability: "Cette politique concerne les établissements qui achètent directement à Foody pour leur activité. Les règles ci-dessous s’appliquent si votre offre acceptée renvoie à cette version. Les conditions particulières de votre offre et les droits impératifs prévus par la loi s’appliquent dans tous les cas.",
    existing: "Pour un contrat antérieur, consultez le devis accepté et les conditions applicables à sa signature. Les conditions générales du 5 mars 2026 prévoient un préavis de 30 jours pour l’abonnement logiciel et excluent le remboursement des périodes de facturation partielles.",
    terms: "Consulter les conditions d’utilisation",
    contact: "Envoyer une demande à Foody",
    instructions: "Écrivez à notre équipe en indiquant le nom de l’établissement, l’adresse e-mail de contact et ce que vous demandez. Si vous l’avez, ajoutez la référence du devis, de la facture ou du matériel. La date de réception de votre demande détermine son traitement. Nous vous confirmerons la date d’effet, les montants concernés et, pour un retour, les modalités d’envoi.",
    confidentiality: "Gardez vos coordonnées de carte et vos codes de sécurité confidentiels. Pour une commande de repas, contactez le restaurant qui vous a vendu la commande.",
    sections: [
      { id: "monthly", title: "Abonnement mensuel sans engagement", paragraphs: [
        "Vous pouvez demander la résiliation à tout moment. Si Foody reçoit la demande avant le renouvellement, l’accès continue jusqu’à la fin de la période déjà payée et la mensualité suivante ne sera pas prélevée. Une résiliation de convenance ne donne pas lieu à un remboursement des jours restants.",
      ] },
      { id: "commitment", title: "Engagement de 12 mois payé chaque mois", paragraphs: [
        "Vous pouvez annoncer dès maintenant que vous ne souhaitez pas renouveler. En cas de résiliation de convenance, les mensualités prévues jusqu’à la fin de l’engagement suivent l’échéancier accepté. Le montant restant n’est pas exigé en une fois du seul fait de votre demande.",
        "À l’échéance, le renouvellement suit le choix inscrit dans l’offre acceptée. Si vous retirez l’autorisation de débiter votre carte, Foody arrête les prochains débits automatiques sur cette carte et vous communique séparément les sommes éventuellement dues.",
      ] },
      { id: "annual", title: "Année payée d’avance", paragraphs: [
        "Un paiement annuel couvre 12 mois. Si vous avez autorisé le renouvellement automatique, vous pouvez l’arrêter avant la prochaine échéance. Si vous avez choisi une seule année, le contrat prend fin à la date convenue. Dans les deux cas, l’accès reste ouvert jusqu’à la fin de la période payée. Une résiliation de convenance ne donne pas lieu à un remboursement au prorata.",
      ] },
      { id: "changes", title: "Devis, remplacement d’offre et options", paragraphs: [
        "Le retrait d’une formule du catalogue ne modifie pas votre accord. Pour changer de formule en cours de contrat, Foody vous présente le nouveau montant, le détail de tout prorata et la date d’effet. Le changement prend effet selon l’avenant que vous acceptez. Le matériel, les licences supplémentaires et les prestations suivent les lignes de votre devis.",
      ] },
      { id: "refunds", title: "Dans quels cas Foody rembourse", paragraphs: [
        "Foody rembourse le montant perçu en trop en cas de double débit, de montant erroné, de débit sans autorisation ou de prélèvement après la date effective de fin. Un montant encore en attente de confirmation est vérifié avant toute correction.",
        "Si vous annulez avant l’activation, Foody restitue l’avance sur les services non commencés. Les prestations distinctes que vous avez expressément commandées et qui ont déjà été exécutées restent dues. Si Foody ne fournit pas le service convenu ou y met fin avant terme de son fait, la part prépayée non fournie est remboursée selon le montant effectivement payé, remise comprise.",
        "Le remboursement revient au moyen de paiement d’origine lorsque c’est possible. Si ce moyen ne peut plus être crédité, Foody convient avec vous d’une autre modalité. Vous pouvez accepter un crédit commercial à la place d’un remboursement. Foody vous confirme le montant et la référence de l’opération.",
      ] },
      { id: "equipment", title: "Matériel vendu, loué ou fourni par un tiers", paragraphs: [
        "Pour du matériel standard acheté directement à Foody et couvert par cette version, demandez le retour dans les 14 jours calendaires suivant la livraison. En cas de changement d’avis, retournez l’équipement complet, inutilisé et non installé avec ses accessoires. Les frais de retour sont à votre charge. Après contrôle, Foody rembourse le prix payé pour le matériel accepté. Le matériel sur mesure suit les conditions annoncées au devis.",
        "Si le matériel arrive défectueux, endommagé ou différent de la commande, signalez-le à Foody. Foody organise le retour à ses frais et, selon la situation, la réparation, le remplacement ou le remboursement. Le délai commercial de 14 jours concerne les changements d’avis. Pour une location ou un prêt, le contrat précise le délai de restitution et le sort du dépôt. Pour un achat direct auprès d’un tiers, adressez la demande au vendeur indiqué sur votre facture.",
      ] },
    ],
  },
  en: {
    title: "Cancellations, returns and refunds",
    description: "How to cancel a Foody business subscription, return equipment or request a billing correction.",
    versionLabel: "Version",
    applicability: "This policy covers establishments that purchase directly from Foody for business use. The rules below apply when your accepted offer refers to this version. The specific terms of your offer and your rights under mandatory law apply in all cases.",
    existing: "For an earlier agreement, refer to your accepted quotation and the terms in effect when you signed. The terms dated 5 March 2026 require 30 days’ notice for software subscriptions and exclude refunds for partial billing periods.",
    terms: "Read the terms of service",
    contact: "Send a request to Foody",
    instructions: "Email our team with the establishment name, a contact email and what you are requesting. Include a quotation, invoice or equipment reference if available. We use the date we receive your request. We will confirm the effective date, the amounts involved and, for a return, the shipping instructions.",
    confidentiality: "Keep card details and security codes private. For a food order, contact the restaurant that sold you the order.",
    sections: [
      { id: "monthly", title: "Monthly subscription with no minimum term", paragraphs: [
        "You can cancel at any time. If Foody receives your request before renewal, you keep access through the period already paid for and the next monthly charge is cancelled. Cancelling for convenience does not entitle you to a refund for the remaining days.",
      ] },
      { id: "commitment", title: "A 12-month commitment paid monthly", paragraphs: [
        "You may give notice of non-renewal at any time. If you cancel for convenience, the monthly fees through the end of the commitment remain payable on the agreed dates. Giving notice does not make the entire balance immediately due.",
        "At the end of the term, renewal follows the option in your accepted offer. If you withdraw permission to charge your card, Foody stops future automatic charges to that card and contacts you separately about any outstanding contractual balance.",
      ] },
      { id: "annual", title: "A year paid in advance", paragraphs: [
        "An annual payment covers 12 months. If you authorized automatic renewal, you can turn it off before the next renewal date. If you chose a single year, the agreement ends on the agreed date. In both cases you keep access through the paid term. Cancelling for convenience does not entitle you to a prorated refund.",
      ] },
      { id: "changes", title: "Quotations, plan changes and add-ons", paragraphs: [
        "Removing a plan from the catalogue does not change your agreement. For a mid-contract change, Foody provides the new price, details of any proration and the effective date. The change takes effect under the amendment you accept. Equipment, additional licences and services follow the corresponding lines in your quotation.",
      ] },
      { id: "refunds", title: "When Foody issues a refund", paragraphs: [
        "Foody returns any amount collected in excess through a duplicate charge, an incorrect amount, an unauthorized charge or a charge after the effective end date. We check the outcome of pending payments before making a correction.",
        "If you cancel before activation, Foody returns the advance for services that have not started. Separately ordered work that you expressly requested and that has already been completed remains payable. If Foody fails to supply the agreed service or ends it early on its own initiative, Foody refunds the unused prepaid portion based on the amount actually paid, including any discount.",
        "Where possible, refunds go back to the original payment method. If it cannot receive the refund, Foody agrees an alternative with you. You may choose an account credit instead. Foody confirms the amount and the transaction reference.",
      ] },
      { id: "equipment", title: "Purchased, rented and third-party equipment", paragraphs: [
        "For standard equipment purchased directly from Foody under this version, request a return within 14 calendar days of delivery. For a change of mind, return the complete, unused and uninstalled equipment with accessories. You pay return shipping. After inspection, Foody refunds the price paid for the accepted items. Custom equipment follows the terms disclosed in the quotation.",
        "Tell Foody if the equipment arrives faulty, damaged or different from your order. Foody arranges return shipping at its expense and, as appropriate, repair, replacement or a refund. The 14-day commercial window is for changes of mind. For rented or loaned equipment, the agreement sets the return date and deposit terms. For purchases made directly from a third party, contact the seller named on the invoice.",
      ] },
    ],
  },
  he: {
    title: "ביטול מנוי, החזרות והחזרים כספיים",
    description: "איך לבטל מנוי עסקי של Foody, להחזיר ציוד או לבקש תיקון חיוב.",
    versionLabel: "גרסה",
    applicability: "מדיניות זו מיועדת לבתי עסק שרוכשים ישירות מ־Foody לצורך פעילותם העסקית. הכללים שלהלן חלים כאשר ההצעה שאישרתם מפנה לגרסה זו. התנאים המיוחדים של ההצעה והזכויות לפי הוראות הדין המחייבות חלים בכל מקרה.",
    existing: "להסכם קודם יש לעיין בהצעת המחיר שאישרתם ובתנאים שחלו במועד החתימה. תנאי השימוש מ־5 במרץ 2026 קובעים הודעה מוקדמת של 30 יום לביטול מנוי תוכנה ואינם מקנים החזר עבור חלק מתקופת חיוב.",
    terms: "לתנאי השימוש",
    contact: "שליחת בקשה ל־Foody",
    instructions: "כתבו לצוות שלנו את שם בית העסק, כתובת הדוא״ל ליצירת קשר ומה אתם מבקשים. אם יש בידיכם מספר הצעה, חשבונית או פריט ציוד, צרפו אותו. מועד קבלת הבקשה אצלנו הוא המועד הקובע לטיפול בה. נאשר לכם את מועד כניסת השינוי לתוקף, את הסכומים הרלוונטיים ובמקרה של החזרה גם את הוראות המשלוח.",
    confidentiality: "שמרו את פרטי הכרטיס ואת קודי האבטחה שלכם בסוד. לפנייה על הזמנת אוכל יש לפנות למסעדה שמכרה לכם את ההזמנה.",
    sections: [
      { id: "monthly", title: "מנוי חודשי ללא תקופת התחייבות", paragraphs: [
        "אפשר לבקש ביטול בכל עת. אם הבקשה מתקבלת אצל Foody לפני החידוש, הגישה נמשכת עד סוף התקופה שכבר שולמה והחיוב החודשי הבא מתבטל. ביטול עקב שינוי דעת אינו מזכה בהחזר עבור הימים שנותרו.",
      ] },
      { id: "commitment", title: "התחייבות ל־12 חודשים בתשלום חודשי", paragraphs: [
        "אפשר להודיע כבר עכשיו שאינכם מעוניינים בחידוש. במקרה של ביטול עקב שינוי דעת, התשלומים החודשיים עד תום ההתחייבות ימשיכו לחול במועדים שסוכמו. עצם הגשת הבקשה אינה מעמידה את מלוא היתרה לפירעון מיידי.",
        "בתום התקופה יחול מסלול החידוש שמופיע בהצעה שאישרתם. אם תבטלו את ההרשאה לחיוב הכרטיס, Foody תפסיק את החיובים האוטומטיים הבאים בכרטיס ותעדכן אתכם בנפרד לגבי יתרה לתשלום מכוח ההסכם, ככל שקיימת.",
      ] },
      { id: "annual", title: "מנוי שנתי ששולם מראש", paragraphs: [
        "תשלום שנתי מכסה 12 חודשים. אם אישרתם חידוש אוטומטי, אפשר לבטל אותו לפני מועד החידוש הבא. אם בחרתם בשנה אחת בלבד, ההסכם מסתיים במועד שנקבע. בשני המקרים הגישה נשמרת עד תום התקופה ששולמה. ביטול עקב שינוי דעת אינו מזכה בהחזר יחסי.",
      ] },
      { id: "changes", title: "הצעות מחיר, החלפת מסלול ותוספות", paragraphs: [
        "הסרת מסלול מהקטלוג אינה משנה את ההסכם שלכם. לפני שינוי מסלול במהלך ההסכם, Foody מציגה את המחיר החדש, את פירוט החיוב היחסי ככל שישנו ואת מועד השינוי. השינוי נכנס לתוקף בהתאם לתיקון ההסכם שאישרתם. על ציוד, רישיונות נוספים ושירותים חלים התנאים המפורטים בשורות המתאימות בהצעת המחיר.",
      ] },
      { id: "refunds", title: "מתי מקבלים החזר כספי", paragraphs: [
        "Foody מחזירה כל סכום שנגבה ביתר עקב כפל חיוב, סכום שגוי, חיוב ללא הרשאה או גבייה לאחר מועד סיום ההסכם בפועל. אם תוצאת התשלום עדיין בבירור, נבדוק אותה לפני ביצוע התיקון.",
        "בביטול לפני ההפעלה, Foody מחזירה את המקדמה על שירותים שטרם החלו. עבודה נפרדת שהוזמנה במפורש וכבר בוצעה נשארת בתשלום. אם Foody אינה מספקת את השירות המוסכם או מסיימת אותו ביוזמתה לפני תום התקופה, יוחזר החלק ששולם מראש ולא סופק, לפי המחיר ששולם בפועל ובהתחשב בכל הנחה.",
        "ככל האפשר, ההחזר מועבר לאמצעי התשלום המקורי. אם הדבר אינו אפשרי, Foody תסכם אתכם דרך חלופית. תוכלו לבחור בזיכוי בחשבון העסק כחלופה להחזר כספי. Foody תאשר לכם את סכום ההחזר ואת מספר האסמכתה.",
      ] },
      { id: "equipment", title: "ציוד שנרכש, הושכר או סופק בידי צד שלישי", paragraphs: [
        "לציוד סטנדרטי שנרכש ישירות מ־Foody לפי גרסה זו, אפשר לבקש החזרה בתוך 14 ימים קלנדריים ממועד המסירה. במקרה של שינוי דעת יש להחזיר את הציוד בשלמותו עם האביזרים, כשהוא לא משומש ולא הותקן. עלות משלוח ההחזרה חלה עליכם. לאחר בדיקה, Foody תחזיר את המחיר ששולם עבור הפריטים שהתקבלו להחזרה. על ציוד שיוצר בהתאמה אישית חלים התנאים שנמסרו בהצעת המחיר.",
        "אם הציוד הגיע פגום, ניזוק או אינו תואם להזמנה, פנו ל־Foody. החברה תארגן את ההחזרה על חשבונה, ולפי הנסיבות תדאג לתיקון, להחלפה או להחזר כספי. פרק הזמן המסחרי של 14 יום נוגע לשינוי דעת. לגבי ציוד בהשכרה או בהשאלה, מועד ההחזרה ותנאי הפיקדון מפורטים בהסכם. ברכישה ישירה מספק חיצוני יש לפנות למוכר שמצוין בחשבונית.",
      ] },
    ],
  },
};
