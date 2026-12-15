import type { Lang } from "@/lib/seo";
import offerGrid from "./offer-grid.json";
import { billingCopy } from "./pricing-billing";

/** Software and setup prices in ILS, excluding VAT. */
export const pricingRates = offerGrid.rates;

/** Equipment and Verifone payment prices in ILS, excluding VAT. */
export const paymentRates = offerGrid.payments;

type ModuleKey = keyof typeof offerGrid.plans;
type SetupKey = "setup" | "orderingSetup" | "training" | "kitchenSetup";
type PaymentServiceCopy = { title: string; help: string; detail?: string };
type PricingCopy = {
  title: string;
  intro: string;
  description: string;
  monthly: string;
  unit: string;
  quote: string;
  homeLink: string;
  plans: Record<ModuleKey, { text: string; items: string[]; note: string }>;
  licenceTitle: string;
  licences: string;
  licenceUnit: string;
  costsTitle: string;
  costsText: string;
  costs: { key: SetupKey; title: string; text: string; unit?: string }[];
  menuNote: string;
  payments: {
    title: string;
    text: string;
    physical: string;
    online: string;
    portableDetail: string;
    mobileDetail: string;
    miniDetail: string;
    deviceUnit: string;
    physicalService: PaymentServiceCopy;
    shvaLicense: PaymentServiceCopy;
    vhqManagement: PaymentServiceCopy;
    includedLabel: string;
    explanationLabel: string;
    activeTerminalMonthly: string;
    terminalMonthly: string;
    optionsTitle: string;
    labRepair: PaymentServiceCopy;
    gateway: PaymentServiceCopy;
    simData: PaymentServiceCopy;
    accessories: PaymentServiceCopy;
    replacement: PaymentServiceCopy;
    transport: PaymentServiceCopy;
    virtualSetup: PaymentServiceCopy;
    activation: string;
    virtualService: PaymentServiceCopy;
    included: string;
    overage: PaymentServiceCopy;
    transactionUnit: string;
    secure: PaymentServiceCopy;
    operationUnit: string;
    additionalVirtual: PaymentServiceCopy;
    options: string;
  };
  projects: string;
  faq: { q: string; a: string }[];
};

/** The modules are independent. Connecting another POS is a separate technical service. */
export const moduleChoice = {
  he: {
    choice: "בוחרים מודול אחד או משלבים כמה. אין צורך בחבילת בסיס.",
    links: {"restaurant": "קופה למסעדה", "ordering": "הזמנות אונליין", "kitchen": "ניהול מטבח ומלאי"},
    unit: "לחודש לסניף, לפני מע״מ",
    fees: "עלויות הקמה",
    setupOnline: "הקמת אתר ההזמנות",
    setupKitchen: "ליווי בהקמת המטבח לפי הצורך, בהצעת מחיר.",
    restaurants: "אפשר להתחיל עם הקופה בלבד. אין צורך במנוי נוסף או בחבילת בסיס.",
    kitchen: "אפשר לבחור רק ב־Foody Kitchen ולהמשיך עם הקופה הקיימת. אין צורך בחבילת בסיס.",
    ordering: "Foody Online עובד גם בלי קופה וללא חבילת בסיס. אפשר להוסיף את Foody Restaurant כדי לנהל יחד הזמנות מהאתר ומהשולחנות.",
    external: "כבר יש לכם קופה?",
    check: "לסנכרון אוטומטי נבדוק את דגם הקופה, גרסת התוכנה ואפשרויות החיבור ונכין הצעת מחיר נפרדת.",
    kitchenDetail: "אפשר לנהל מתכונים, עלויות ומלאי בלי לחבר קופה. עדכון המלאי לפי מכירות דורש גם התאמה בין פריטי המכירה למתכונים.",
    orderingDetail: "אפשר לקבל ולנהל את ההזמנות באתר דרך המשרד האחורי של Foody בלי להחליף את הקופה.",
    ask: "לבדיקת התאמה",
    q: "אפשר להזמין רק מודול אחד ולהישאר עם הקופה שלי?",
    a: "כן. אפשר לבחור במודול אחד בלבד, בלי חבילת בסיס. Foody Online מאפשר לקבל הזמנות באתר ו־Foody Kitchen מאפשר לנהל מתכונים, מלאי ועלויות. שניהם זמינים גם בלי Foody Restaurant. סנכרון עם קופה חיצונית כפוף לבדיקת התאמה ולהצעת מחיר נפרדת.",
  },
  fr: {
    choice: "Choisissez un module ou combinez-en plusieurs. Aucun abonnement de base obligatoire.",
    links: {"restaurant": "Caisse restaurant", "ordering": "Commandes en ligne", "kitchen": "Gestion de cuisine"},
    unit: "HT par mois et par établissement",
    fees: "Frais de départ",
    setupOnline: "Création du site de commande",
    setupKitchen: "Aide à la mise en service sur devis, selon vos besoins.",
    restaurants: "La caisse fonctionne seule, sans abonnement de base ni autre module obligatoire.",
    kitchen: "Vous pouvez utiliser Foody Kitchen seul et garder votre caisse, sans abonnement de base.",
    ordering: "Foody Online fonctionne seul, sans abonnement de base. Pour réunir les commandes du site et de la salle, vous pouvez ajouter Foody Restaurant.",
    external: "Vous avez déjà une caisse ?",
    check: "Pour une synchronisation automatique, nous vérifions le modèle, la version et les possibilités de connexion avant de vous proposer un devis séparé.",
    kitchenDetail: "Gérez vos recettes, vos coûts et vos stocks sans connecter votre caisse. Pour déduire les ingrédients à chaque vente, il faut aussi associer les articles vendus aux recettes.",
    orderingDetail: "Vous pouvez recevoir et traiter vos commandes en ligne dans le back-office Foody en conservant votre caisse actuelle.",
    ask: "Vérifier la compatibilité",
    q: "Puis-je prendre un seul module et garder ma caisse ?",
    a: "Oui. Chaque module fonctionne seul, sans abonnement de base. Vous pouvez choisir Foody Online pour vendre sur votre site ou Foody Kitchen pour gérer recettes, stocks et coûts, sans souscrire à Foody Restaurant. La synchronisation avec une caisse externe nécessite une vérification de compatibilité et un devis séparé.",
  },
  en: {
    choice: "Choose one module or combine several. Each works independently, with no base subscription required.",
    links: {"restaurant": "Restaurant POS", "ordering": "Online ordering", "kitchen": "Kitchen management"},
    unit: "Per month per location, excl. VAT",
    fees: "Setup fees",
    setupOnline: "Ordering website setup",
    setupKitchen: "Optional onboarding is quoted according to your needs.",
    restaurants: "Use the POS on its own. No base subscription or other module is required.",
    kitchen: "Keep your POS and use Foody Kitchen on its own. No base subscription required.",
    ordering: "Use Foody Online on its own with no base subscription. Add Foody Restaurant if you want to manage online and table orders together.",
    external: "Already have a POS?",
    check: "To sync automatically, we check your POS model, software version and connection options before quoting the integration separately.",
    kitchenDetail: "Manage recipes, costs and stock without connecting your POS. To deduct ingredients from sales, you also need to link each item sold to its recipe.",
    orderingDetail: "Keep your existing POS and manage website orders separately in the Foody back office.",
    ask: "Check compatibility",
    q: "Can I choose just one module and keep my current POS?",
    a: "Yes. Each module works on its own, with no base subscription. Choose Foody Online for website orders or Foody Kitchen for recipes, stock and costs without subscribing to Foody Restaurant. Syncing a third-party POS requires a compatibility check and a separate quote.",
  },
} as const;

/** Localized copy for the three independent modules and their additional fees. */
export const pricing: Record<Lang, PricingCopy> = {
  fr: {
    title: "Combien coûte Foody ?",
    intro: "Prix mensuels HT par établissement",
    description: "En Israël, choisissez la caisse, les commandes en ligne ou la gestion de cuisine sans abonnement de base. Comparez les tarifs, la mise en service et le support premium.",
    monthly: "/ mois",
    unit: "Abonnements HT par établissement",
    quote: "Sur devis",
    homeLink: "Découvrez nos offres et leurs tarifs",
    plans: {
      restaurant: {
        text: "Gérez la caisse et le service en salle.",
        items: ["Caisse sur iPad ou terminal compatible", "Plan de salle, tables et additions", "Commande QR à table, interface web incluse"],
        note: "2 postes de caisse inclus · comptes personnels pour votre équipe",
      },
      ordering: {
        text: "Vendez en ligne sur un site à votre image.",
        items: ["Site de commande personnalisé", "Commandes à emporter et en livraison", "Suivi des commandes et fiches clients"],
        note: "Sans caisse ni imprimante imposée · 0 % de commission Foody",
      },
      kitchen: {
        text: "Pilotez vos préparations, vos achats et vos marges.",
        items: ["Recettes, stocks et food cost", "Réceptions et écarts fournisseurs", "Prévisions de ventes et Foody Compagnon", "Écran de suivi des commandes en cuisine"],
        note: "1 accès chef et 1 licence écran cuisine (KDS) inclus",
      },
    },
    licenceTitle: "Des licences par poste, pas par employé",
    licences: "2 postes actifs inclus avec Restaurant, 3 avec Intégral. Chaque employé garde son compte personnel et peut travailler sur un poste disponible. Un iPad ou un Victa utilisé comme caisse compte pour un poste ; un terminal réservé au paiement ne compte pas.",
    licenceUnit: "HT par mois et par poste supplémentaire",
    costsTitle: "Mise en service",
    costsText: "Ces prestations sont facturées une seule fois, selon les modules choisis. La formation sur place reste facultative.",
    costs: [
      { key: "setup", title: "Mise en service Restaurant", text: "Paramétrage de la caisse et du plan de salle, formation à distance.", unit: "HT" },
      { key: "orderingSetup", title: "Création et mise en ligne du site Foody Online", text: "Personnalisation du site et configuration du retrait et de la livraison.", unit: "HT" },
      { key: "training", title: "Formation sur place, en option", text: "Une journée avec votre équipe.", unit: "HT / jour" },
      { key: "kitchenSetup", title: "Accompagnement Cuisine, selon vos besoins", text: "Aide à la reprise de vos recettes, stocks et fournisseurs." },
    ],
    menuNote: "Avec Restaurant ou Online, nous importons le menu que vous fournissez, une seule fois pour les deux modules. Vous souhaitez nous confier la création du menu et des formules de A à Z ? Nous la chiffrons séparément.",
    payments: {
      title: "Matériel et paiements",
      text: "Prix HT applicables aux équipements et services de paiement que vous choisissez.",
      physical: "Paiement en salle",
      online: "Paiement en ligne",
      portableDetail: "Terminal mobile avec imprimante intégrée pour les reçus.",
      mobileDetail: "Terminal pour encaisser à table, sans imprimante intégrée.",
      miniDetail: "Terminal compact pour le comptoir.",
      deviceUnit: "à l’achat, par appareil",
      physicalService: {
        title: "Service mensuel du terminal EMV",
        detail: "Requis pour chaque terminal actif.",
        help: "Ce forfait couvre la licence de paiement et la gestion à distance du terminal.",
      },
      shvaLicense: { title: "Licence SHVA", help: "Licence du logiciel qui permet au terminal d’accepter les paiements par carte en Israël, avec les mises à jour requises." },
      vhqManagement: { title: "Gestion à distance (VHQ)", help: "Verifone peut superviser le terminal à distance et y installer les mises à jour logicielles et de sécurité." },
      includedLabel: "Inclus",
      explanationLabel: "Détails sur {service}",
      activeTerminalMonthly: "/ mois par terminal actif",
      terminalMonthly: "/ mois par terminal",
      optionsTitle: "Options et accessoires",
      labRepair: { title: "Réparation EMV en laboratoire", help: "Prise en charge des réparations et du remplacement de pièces selon la couverture. Le transport est proposé sur devis." },
      gateway: { title: "Passerelle de paiement (GW)", help: "Achemine les transactions vers SHVA si votre configuration d’encaissement utilise cette passerelle." },
      simData: { title: "Carte SIM Data", help: "Permet à un terminal compatible de se connecter au réseau mobile pour encaisser sans Wi-Fi." },
      accessories: { title: "Dock de recharge et support de comptoir", help: "Le dock recharge le terminal. Le support le maintient en place au comptoir. Le choix dépend du modèle." },
      replacement: { title: "Terminal de secours ou remplacement", help: "Un appareil de secours ou de remplacement peut être proposé selon le modèle, la disponibilité et votre couverture." },
      transport: { title: "Collecte et retour du terminal", help: "Sur demande, le terminal est collecté pour la réparation en laboratoire, puis rapporté." },
      virtualSetup: { title: "Activation du terminal virtuel", help: "Mise en service, payée une fois, pour activer l’encaissement par carte sur votre site." },
      activation: "à l’activation",
      virtualService: { title: "Service du terminal virtuel", help: "Forfait mensuel qui permet d’encaisser les paiements par carte sur votre site, avec un volume de transactions inclus." },
      included: "{n} transactions incluses par mois",
      overage: { title: "Au-delà du forfait mensuel", help: "Frais appliqués à chaque transaction supplémentaire une fois la limite mensuelle atteinte." },
      transactionUnit: "/ transaction supplémentaire",
      secure: { title: "3D Secure, en option", help: "Vérification de l’identité du client lors du paiement en ligne, par exemple dans son application bancaire. L’activation et chaque vérification sont facturées séparément." },
      operationUnit: "/ opération 3D Secure",
      additionalVirtual: { title: "Terminal virtuel supplémentaire", help: "Peut être nécessaire si vous enregistrez des cartes ou utilisez un contrôle du code de sécurité de la carte (CVV), selon votre configuration." },
      options: "Autres terminaux sur devis. Les commissions d’encaissement dépendent de votre contrat avec l’acquéreur.",
    },
    projects: "Bornes Kiosk, impression des bons en cuisine, SMS, intégrations et projets multi-établissements sur devis.",
    faq: [
      { q: moduleChoice.fr.q, a: moduleChoice.fr.a },
      { q: "Que signifie 0 % de commission Foody ?", a: "Foody Online fonctionne au forfait mensuel. Foody ne prélève pas de pourcentage sur vos commandes directes. Les frais de paiement et les prestations externes se chiffrent séparément." },
      { q: billingCopy.fr.faqQuestion, a: billingCopy.fr.faqAnswer },
    ],
  },
  en: {
    title: "How much does Foody cost?",
    intro: "Monthly rates per location, excluding VAT",
    description: "Choose restaurant POS, online ordering or kitchen management in Israel with no base subscription. Compare monthly rates, setup and optional support.",
    monthly: "/ month",
    unit: "Subscriptions per location, excluding VAT",
    quote: "On request",
    homeLink: "Explore our modules and pricing",
    plans: {
      restaurant: {
        text: "Run your POS and table service.",
        items: ["POS on an iPad or compatible terminal", "Floor plan, tables and bills", "Table QR ordering, web interface included"],
        note: "2 active POS devices included · personal staff accounts",
      },
      ordering: {
        text: "Sell online through a site designed for your restaurant.",
        items: ["Custom ordering website", "Pickup and delivery orders", "Order tracking and customer profiles"],
        note: "No mandatory POS or printer · 0% Foody commission",
      },
      kitchen: {
        text: "Manage prep, purchasing and margins.",
        items: ["Recipes, stock and food cost", "Supplier receipts and discrepancies", "Sales forecasts and Foody Companion", "Kitchen display for order tracking"],
        note: "1 chef account and 1 kitchen display (KDS) licence included",
      },
    },
    licenceTitle: "Licences per device, not per employee",
    licences: "Restaurant includes 2 active POS devices; Integral includes 3. Each employee keeps a personal account and can use an available device. An iPad or Victa running POS counts as one device; a payment-only terminal does not.",
    licenceUnit: "per additional POS device/month, excl. VAT",
    costsTitle: "One-time setup fees",
    costsText: "These fees apply to the modules and services you choose.",
    costs: [
      { key: "setup", title: "Restaurant setup", text: "POS and floor plan configuration, with remote training.", unit: "excl. VAT" },
      { key: "orderingSetup", title: "Foody Online website setup and launch", text: "Website design and setup for pickup and delivery.", unit: "excl. VAT" },
      { key: "training", title: "Optional on-site training", text: "One day with your team.", unit: "per day, excl. VAT" },
      { key: "kitchenSetup", title: "Kitchen onboarding as needed", text: "Help importing recipes, stock and suppliers." },
    ],
    menuNote: "Restaurant and Online setup includes importing the menu you supply, once for both modules. Creating your menu and meal deals from scratch is a separate service quoted on request.",
    payments: {
      title: "Hardware and payments",
      text: "Prices exclude VAT and apply to the equipment and payment services you choose.",
      physical: "In-person payments",
      online: "Online payments",
      portableDetail: "Mobile terminal with a built-in receipt printer.",
      mobileDetail: "Tableside payment terminal without a built-in printer.",
      miniDetail: "Compact terminal for the counter.",
      deviceUnit: "purchase price per device",
      physicalService: {
        title: "Monthly EMV terminal service",
        detail: "Required for each active terminal.",
        help: "This plan covers the payment licence and remote management for the terminal.",
      },
      shvaLicense: { title: "SHVA licence", help: "Licences the software that lets the terminal accept card payments in Israel and covers required updates." },
      vhqManagement: { title: "Remote management (VHQ)", help: "Verifone can monitor the terminal remotely and install software and security updates." },
      includedLabel: "Included",
      explanationLabel: "About {service}",
      activeTerminalMonthly: "/ month per active terminal",
      terminalMonthly: "/ month per terminal",
      optionsTitle: "Options and accessories",
      labRepair: { title: "EMV lab repair", help: "Covers repairs and replacement parts subject to your coverage. Transport is quoted separately." },
      gateway: { title: "Payment gateway (GW)", help: "Routes transactions to SHVA if your payment setup uses this gateway." },
      simData: { title: "Data SIM card", help: "Connects a compatible terminal to the mobile network so it can take payments without Wi-Fi." },
      accessories: { title: "Charging dock and counter stand", help: "The dock charges the terminal. The stand holds it in place at the counter. Options depend on your model." },
      replacement: { title: "Spare or replacement terminal", help: "A spare or replacement device may be available depending on the model, stock and your coverage." },
      transport: { title: "Terminal collection and return", help: "On request, the terminal is collected for lab repair and returned afterwards." },
      virtualSetup: { title: "Virtual terminal activation", help: "One-time setup to enable online card payments on your site." },
      activation: "at activation",
      virtualService: { title: "Virtual terminal service", help: "Monthly service that processes online card payments on your site and includes a set number of transactions." },
      included: "{n} transactions included per month",
      overage: { title: "Above the monthly allowance", help: "Applies to each additional transaction once you reach your monthly limit." },
      transactionUnit: "/ additional transaction",
      secure: { title: "Optional 3D Secure", help: "Verifies the customer’s identity during online checkout, for example in their banking app. Activation and each verification are billed separately." },
      operationUnit: "/ 3D Secure operation",
      additionalVirtual: { title: "Additional virtual terminal", help: "May be required if your payment setup uses saved cards or checks the card security code (CVV)." },
      options: "Other terminals are quoted separately. Card processing fees depend on your acquiring agreement.",
    },
    projects: "Kiosks, kitchen ticket printing, SMS, integrations and multi-location projects are quoted separately.",
    faq: [
      { q: moduleChoice.en.q, a: moduleChoice.en.a },
      { q: "What does 0% Foody commission mean?", a: "Foody Online has a fixed monthly subscription. Foody charges no percentage on your direct orders. Payment fees and external services are priced separately." },
      { q: billingCopy.en.faqQuestion, a: billingCopy.en.faqAnswer },
    ],
  },
  he: {
    title: "מחיר קופה למסעדה ומודולים לבחירה",
    intro: "מחיר חודשי לסניף, לפני מע״מ",
    description: "מחיר קופה למסעדה בישראל, הזמנות אונליין וניהול מטבח. בוחרים מודול אחד או משלבים כמה, ללא חבילת בסיס. השוו מחירים, עלויות הקמה ותמיכת פרימיום.",
    monthly: "לחודש",
    unit: "מחירי המנוי לסניף, לפני מע״מ",
    quote: "בהצעת מחיר",
    homeLink: "לכל המודולים והמחירים",
    plans: {
      restaurant: {
        text: "ניהול הקופה והשירות בשולחנות.",
        items: ["קופה ב־iPad או במסוף תואם", "מפת שולחנות וניהול חשבונות", "הזמנות QR בשולחן, כולל ממשק אינטרנט"],
        note: "2 עמדות קופה כלולות · חשבונות אישיים לצוות",
      },
      ordering: {
        text: "מכירה אונליין מאתר בעיצוב העסק שלכם.",
        items: ["אתר הזמנות מותאם לעסק", "הזמנות לאיסוף עצמי ולמשלוח", "מעקב הזמנות וכרטיסי לקוחות"],
        note: "0% עמלת Foody על הזמנות ישירות",
      },
      kitchen: {
        text: "ניהול הכנות, רכש ורווחיות.",
        items: ["מתכונים, מלאי ועלות מנה", "קבלת סחורה ובדיקת פערים מול ספקים", "תחזיות מכירה ו־Foody Companion", "מסך למעקב אחר הזמנות במטבח"],
        note: "גישה אחת לשף ורישיון אחד למסך מטבח (KDS)",
      },
    },
    licenceTitle: "רישיונות לפי עמדה, לא לפי עובד",
    licences: "2 עמדות קופה פעילות כלולות ב־Foody Restaurant, ו־3 ב־Integral. לכל עובד חשבון אישי והוא יכול לעבוד בעמדה זמינה. iPad או Victa המשמש כקופה נחשב עמדה; מסוף לתשלום בלבד אינו נחשב עמדה.",
    licenceUnit: "לחודש לכל עמדת קופה נוספת, לפני מע״מ",
    costsTitle: "דמי הקמה חד־פעמיים",
    costsText: "דמי ההקמה חלים על המודולים והשירותים שתבחרו.",
    costs: [
      { key: "setup", title: "הקמת Foody Restaurant", text: "הגדרת הקופה ומפת השולחנות, כולל הדרכה מרחוק.", unit: "לפני מע״מ" },
      { key: "orderingSetup", title: "הקמה והשקה של אתר ההזמנות", text: "התאמת האתר לעסק והגדרת איסוף עצמי ומשלוחים.", unit: "לפני מע״מ" },
      { key: "training", title: "הדרכה בבית העסק, לפי בחירה", text: "יום הדרכה אחד לצוות שלכם.", unit: "ליום, לפני מע״מ" },
      { key: "kitchenSetup", title: "ליווי בהקמת המטבח לפי הצורך", text: "עזרה בהעברת מתכונים, מלאי וספקים." },
    ],
    menuNote: "בהקמת Restaurant או Online אנחנו קולטים את התפריט שתספקו פעם אחת לשני המודולים. אם תרצו שנבנה עבורכם את התפריט והארוחות העסקיות מאפס, נגיש הצעת מחיר נפרדת.",
    payments: {
      title: "ציוד ותשלומים",
      text: "המחירים לפני מע״מ וחלים על הציוד ושירותי התשלום שבחרתם.",
      physical: "תשלומים בבית העסק",
      online: "תשלומים אונליין",
      portableDetail: "מסוף נייד עם מדפסת קבלות מובנית.",
      mobileDetail: "מסוף לתשלום בשולחן ללא מדפסת מובנית.",
      miniDetail: "מסוף קומפקטי לדלפק.",
      deviceUnit: "מחיר רכישה למכשיר",
      physicalService: {
        title: "שירות חודשי למסוף EMV",
        detail: "נדרש לכל מסוף פעיל.",
        help: "השירות כולל את רישיון התשלומים ואת ניהול המסוף מרחוק.",
      },
      shvaLicense: { title: "רישיון שב״א", help: "רישיון לתוכנה שמאפשרת למסוף לקבל תשלומי כרטיס בישראל, כולל עדכוני תוכנה נדרשים." },
      vhqManagement: { title: "ניהול מסוף מרחוק (VHQ)", help: "Verifone יכולה לנטר את המסוף מרחוק ולהתקין בו עדכוני תוכנה ואבטחה." },
      includedLabel: "כלול",
      explanationLabel: "מידע על {service}",
      activeTerminalMonthly: "לחודש למסוף פעיל",
      terminalMonthly: "לחודש למסוף",
      optionsTitle: "שירותים אופציונליים ואביזרים",
      labRepair: { title: "תיקון מסופי EMV במעבדה", help: "השירות מכסה תיקונים והחלפת רכיבים בהתאם לכיסוי. השינוע מתומחר בנפרד בהצעת מחיר." },
      gateway: { title: "מתג סליקה (GW)", help: "מנתב את העסקאות לשב״א כאשר תצורת הסליקה שלכם משתמשת במתג זה." },
      simData: { title: "כרטיס SIM לגלישה", help: "מחבר מסוף תואם לרשת סלולרית כדי לקבל תשלומים גם בלי Wi-Fi." },
      accessories: { title: "תחנת טעינה ומעמד לדלפק", help: "תחנת הטעינה מטעינה את המסוף. המעמד מקבע אותו על הדלפק. האפשרויות תלויות בדגם." },
      replacement: { title: "מסוף חלופי או לגיבוי", help: "ניתן להציע מסוף חלופי או לגיבוי בהתאם לדגם, לזמינות ולכיסוי שלכם." },
      transport: { title: "איסוף והחזרת המסוף", help: "לפי בקשה, המסוף נאסף לתיקון במעבדה ומוחזר לאחר מכן." },
      virtualSetup: { title: "הפעלת מסוף וירטואלי", help: "הקמה בתשלום חד-פעמי שמאפשרת לקבל תשלומי כרטיס באתר שלכם." },
      activation: "בעת ההפעלה",
      virtualService: { title: "שירות מסוף וירטואלי", help: "שירות חודשי לקבלת תשלומי כרטיס באתר. השירות כולל מכסת עסקאות חודשית." },
      included: "{n} עסקאות כלולות בחודש",
      overage: { title: "מעבר למכסה החודשית", help: "תשלום על כל עסקה נוספת לאחר ניצול המכסה החודשית." },
      transactionUnit: "לכל עסקה נוספת",
      secure: { title: "3D Secure, לפי בחירה", help: "אימות זהות הלקוח בתשלום אונליין, למשל באפליקציית הבנק. ההפעלה וכל אימות מחויבים בנפרד." },
      operationUnit: "לכל פעולת 3D Secure",
      additionalVirtual: { title: "מסוף וירטואלי נוסף", help: "עשוי להידרש בתצורת תשלום עם כרטיסים שמורים או בדיקת קוד האבטחה של הכרטיס (CVV)." },
      options: "מסופים אחרים מתומחרים בהצעת מחיר. עמלות הסליקה נקבעות בהסכם מול הסולק.",
    },
    projects: "עמדות קיוסק, הדפסת בוני מטבח, הודעות SMS, אינטגרציות ופרויקטים מרובי סניפים מתומחרים בהצעת מחיר.",
    faq: [
      { q: moduleChoice.he.q, a: moduleChoice.he.a },
      { q: "מה המשמעות של 0% עמלת Foody?", a: "Foody Online מחויב במנוי חודשי קבוע. Foody לא גובה אחוז מההזמנות הישירות שלכם. דמי תשלום ושירותים חיצוניים מתומחרים בנפרד." },
      { q: billingCopy.he.faqQuestion, a: billingCopy.he.faqAnswer },
    ],
  },
};

/** Short copy for software bundles, separate from setup, equipment and processing fees. */
export const bundleCopy = {
  fr: { title: 'Combinez vos modules', recommended: 'Notre offre recommandée', integral: 'La salle, les commandes et la cuisine, dans un même système.', duo: 'La caisse et votre site de commande réunis.', cta: 'Composer mon Foody', excluded: 'Abonnements logiciels uniquement. Mise en service, matériel, formation, options et services de paiement en supplément.', accounts: 'Chaque employé garde son compte personnel.', devices: 'postes de caisse actifs', qr: 'Le parcours web nécessaire au QR à table est compris dans Restaurant. Commandes ajoute la vente à distance : retrait, livraison et précommandes.', printing: 'Foody Online fonctionne seul, sans caisse ni imprimante imposée. Pour imprimer les bons sur place, nous prévoyons le matériel ou le relais compatible.' },
  en: { title: 'Combine your modules', recommended: 'Our recommended offer', integral: 'Dining room, online orders and kitchen in one system.', duo: 'Your POS and ordering website together.', cta: 'Build my Foody', excluded: 'Software subscriptions only. Setup, equipment, training, options and payment services are charged separately.', accounts: 'Each employee keeps a personal account.', devices: 'active POS devices', qr: 'Restaurant includes the web interface needed for table QR ordering. Orders adds remote sales: pickup, delivery and preorders.', printing: 'Foody Online works independently, without a mandatory POS or printer. Printing tickets on site requires compatible equipment or a relay.' },
  he: { title: 'משלבים מודולים', recommended: 'ההצעה המומלצת שלנו', integral: 'אולם המסעדה, ההזמנות והמטבח במערכת אחת.', duo: 'הקופה ואתר ההזמנות יחד.', cta: 'מרכיבים את ה־Foody שלי', excluded: 'מנויי תוכנה בלבד. הקמה, ציוד, הדרכה, אפשרויות נוספות ושירותי תשלום מחויבים בנפרד.', accounts: 'לכל עובד נשאר חשבון אישי.', devices: 'עמדות קופה פעילות', qr: 'מודול המסעדה כולל את ממשק האינטרנט הדרוש להזמנת QR בשולחן. מודול ההזמנות מוסיף מכירה מרחוק: איסוף, משלוחים והזמנות מראש.', printing: 'Foody Online פועל באופן עצמאי, ללא קופה או מדפסת חובה. להדפסת הזמנות במקום נדרש ציוד תואם או רכיב קישור.' },
};

/** Distinguish recurring software, one-time implementation and agreed support. */
export const serviceCopy = {
  fr: {
    navigation: "Détail du budget",
    modules: { restaurant: "Caisse", ordering: "En ligne", kitchen: "Cuisine" },
    chef: "accès chef",
    subscription: "Abonnement logiciel",
    schedule: "Mensuel ou annuel",
    setup: "Mise en service",
    once: "Une seule fois",
    premium: "Support premium",
    optional: "En option, sur devis",
    launch: "Tarifs de lancement garantis 12 mois pour les 10 premiers établissements. Votre devis confirme l’éligibilité et les conditions de renouvellement.",
    premiumTitle: "Un accompagnement au quotidien",
    premiumText: "Votre carte change chaque semaine ? Vous formez de nouveaux serveurs ? Nous pouvons mettre à jour vos menus, adapter vos formules et accompagner votre équipe dans la prise en main de Foody.",
    terms: "Le devis précise le tarif, les prestations, les horaires de disponibilité et les délais de réponse. Ce suivi est facturé séparément de l’abonnement et de la mise en service.",
    request: "Demander un devis",
    subject: "Foody – Demande de devis pour le support premium",
    help: "Consulter le centre d’aide",
    faq: "Que comprend la mise en service et quand choisir le support premium ?",
    answer: "La mise en service couvre la configuration initiale et l’import du menu fourni pour Restaurant ou Online. La création complète du menu et des formules fait l’objet d’un devis distinct. Le support premium est facultatif. Son prix, les horaires et les délais de réponse sont convenus par écrit.",
  },
  en: {
    navigation: "Pricing breakdown",
    modules: { restaurant: "POS", ordering: "Online", kitchen: "Kitchen" },
    chef: "chef user",
    subscription: "Software subscription",
    schedule: "Monthly or annual",
    setup: "Setup",
    once: "One-time fee",
    premium: "Premium support",
    optional: "Optional, by quote",
    launch: "The first 10 locations can secure launch rates for 12 months. Your quote confirms eligibility and renewal terms.",
    premiumTitle: "Ongoing help for your team",
    premiumText: "Changing the menu often or training new staff? Choose the help you need with menu updates, meal deals and ongoing guidance for your team.",
    terms: "Your quote specifies the price, services, coverage hours and response times. Premium support is billed separately from your subscription and setup.",
    request: "Request a support quote",
    subject: "Foody – Premium support quote request",
    help: "Visit the help center",
    faq: "What does setup cover and when would I choose premium support?",
    answer: "Setup covers the initial configuration and the import of your existing menu for Restaurant or Online. Creating a menu and meal deals from scratch is quoted separately. Premium support is optional, with pricing, service hours and response times agreed in writing.",
  },
  he: {
    navigation: "פירוט העלויות",
    modules: { restaurant: "קופה", ordering: "אונליין", kitchen: "מטבח" },
    chef: "גישת שף",
    subscription: "מנוי לתוכנה",
    schedule: "חודשי או שנתי",
    setup: "הקמה",
    once: "תשלום חד־פעמי",
    premium: "תמיכת פרימיום",
    optional: "לבחירה, בהצעת מחיר",
    launch: "מחירי ההשקה מובטחים ל־12 חודשים לעשרת בתי העסק הראשונים. הזכאות ותנאי החידוש יפורטו בהצעת המחיר.",
    premiumTitle: "ליווי שוטף שמתאים לצוות שלכם",
    premiumText: "משנים תפריט לעיתים קרובות או מכשירים צוות חדש? נוכל לעזור בעדכון התפריט, בהתאמת הארוחות העסקיות ובהדרכה שוטפת של הצוות.",
    terms: "בהצעת המחיר נפרט את העלות, השירותים, שעות הזמינות וזמני המענה. התשלום על תמיכת פרימיום נפרד מדמי המנוי וההקמה.",
    request: "לקבלת הצעת מחיר לתמיכה",
    subject: "Foody – בקשה להצעת מחיר לתמיכת פרימיום",
    help: "למרכז העזרה",
    faq: "מה כוללת ההקמה ומתי כדאי לבחור בתמיכת פרימיום?",
    answer: "ההקמה כוללת הגדרות ראשוניות וקליטת תפריט שתספקו עבור Restaurant או Online. בניית תפריט וארוחות עסקיות מאפס מתומחרת בנפרד. תמיכת פרימיום היא שירות לבחירה. המחיר, שעות הפעילות וזמני המענה נקבעים מראש ובכתב.",
  },
} satisfies Record<Lang, Record<string, string | Record<ModuleKey, string>>>;
