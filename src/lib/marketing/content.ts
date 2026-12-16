import type { Lang } from "@/lib/seo";
import { pricing } from "./pricing";

export type Faq = { q: string; a: string };
export type Feature = { title: string; text: string };
export type SolutionKey =
  | "restaurants"
  | "chains"
  | "retail"
  | "pos"
  | "kitchen"
  | "ordering"
  | "payments"
  | "hardware"
  | "equipment"
  | "companion";
export type Solution = {
  title: string;
  sectionTitle?: string;
  description: string;
  heading: string;
  intro: string;
  features: Feature[];
  faq: Faq[];
};

const he = {
  home: {
    title: "היא מערכת לניהול מסעדה בישראל.",
    included: "הקמה והדרכה כלולות במנוי",
    description:
      "קופה למסעדה, הזמנות אונליין וניהול מטבח ומלאי. כל מודול זמין בנפרד, ללא חבילת בסיס.",
    retailLink: "קופה לחנות",
    management: "ניהול מסעדה",
    dishCost: "כמה באמת עולה לכם כל מנה?",
    costText:
      "מחיר חומר גלם עלה? ב־Foody Kitchen רואים איך השינוי משפיע על עלות המנה, בודקים מה נשאר במלאי ומתכננים את הרכישה הבאה.",
    calculate: "למחשבון פוד קוסט חינם",
    founders: ["ממסעדנים,", "למסעדנים."],
    storyLink: "הסיפור שלנו",
    storyTitle: "הסיפור של Foody",
    intro: "איך אתם עובדים?",
    introText:
      "מוכרים בדלפק, מגישים לשולחן או מנהלים כמה סניפים? התחילו במה שצריך היום והוסיפו כלים כשהעסק גדל.",
    sectorText: [
      "כל ההזמנות, השולחנות והמטבח באותו קצב.",
      "ייצור, חומרי גלם וספקים. שליטה שמתחילה בפרטים.",
      "קופה נוחה ותשלום מהיר. גם כשהדלפק קטן.",
    ],
    platformTitle: "מערכת אחת. שלושה מודולים.\nהבחירה שלכם.",
    platformText:
      "כבר יש לכם קופה? אפשר להישאר איתה ולהתחיל רק עם הזמנות אונליין או עם ניהול המטבח. חיבור אוטומטי לקופה קיימת דורש בדיקת התאמה והצעת מחיר.",
    featureTitles: ["קופה למסעדה", "הזמנות אונליין", "ניהול מטבח ומלאי"],
    featureTexts: [
      "פותחים שולחן, מקבלים הזמנות ומפצלים חשבון באייפד או באנדרואיד. הזמנה ב־QR בשולחן כלולה.",
      "מקבלים הזמנות לאיסוף עצמי ולמשלוח באתר משלכם ומנהלים אותן בנפרד מהקופה הקיימת.",
      "מחשבים פוד קוסט לפי מתכונים ומחירי קנייה, עוקבים אחרי המלאי ומתכננים הכנות גם בלי לחבר קופה.",
    ],
    opsTitle: "יותר מסניף אחד.\nאותה שליטה בפרטים.",
    opsText:
      "רשת טובה מתחילה בתפעול מדויק. מתכננים ייצור, עוקבים אחרי עלויות, מנהלים ספקים ובודקים פערים בין התכנון למה שקרה בפועל.",
    opsItems: [
      "תוכניות ייצור והכנות",
      "עלות מנה ופחת",
      "מלאי והזמנות מספקים",
      "ניהול גישה לפי סניף ותפקיד",
    ],
    opsCta: "הפתרון לרשתות",
    paymentsTitle: "גם לתנאי הסליקה שלכם\nמגיע שדרוג.",
    paymentsText:
      "אנחנו בונים הצעות סליקה תחרותיות לפי המחזור, סוג הפעילות ואופן התשלום שלכם. קבלו הצעה ברורה שמפרידה בין תוכנה, חומרה וסליקה.",
    paymentsCta: "לקבלת הצעת סליקה",
    providerNote:
      "החיבור נבחר לפי המדינה, סוג העסק והסכם הסליקה. Stancer מיועד לשווקים הנתמכים על ידו.",
    providers: [
      "מסופים ותשלומים",
      "סליקה בישראל",
      "סליקה ומסמכים",
      "תשלומים בשווקים נתמכים",
    ],
    faq: [
      {
        q: "אפשר לשלוח אישורי הזמנה מחשבון Gmail של המסעדה?",
        a: "אם Gmail זמין, בעל המסעדה יכול לחבר אותו ב־FoodyAdmin בהגדרות הדוא״ל, תחת שולח. Foody Mail מאמתת את הכתובת ומבקשת הרשאה לשלוח אישורי הזמנה, הזמנות רכש לספקים ולוחות משלוחים. אין גישה לקריאת תיבת הדואר הנכנס. אפשר לחזור לשליחה דרך Foody בכל עת.",
      },
      {
        q: "האם Foody מתאים רק למסעדות?",
        a: "לא. Foody מציע קופה ותשלומים גם לחנויות ולעסקים קטנים. למסעדות ולרשתות יש בנוסף כלים ייעודיים לשולחנות, הזמנות, מטבח, ייצור, food cost וספקים. בהדגמה נבדוק את תהליכי העבודה והציוד שמתאימים לעסק שלכם.",
      },
      {
        q: "אפשר להמשיך להשתמש בציוד הקיים?",
        a: "בהדגמה נבדוק את דגם הטאבלט, גרסת מערכת ההפעלה, המדפסת, המסוף וספק הסליקה שלכם. כך תוכלו לדעת איזה ציוד אפשר להשאיר ומה צריך להחליף לפני ההתקנה.",
      },
      {
        q: "מה קורה אם צריך עזרה בזמן השירות?",
        a: "שירותי הענן והתשלומים המקוונים דורשים חיבור לאינטרנט. אם אתם זקוקים לליווי בשעות מסוימות, כדאי לציין זאת בהדגמה. תמיכת פרימיום היא שירות נפרד לבחירה. שעות הפעילות וזמני המענה מפורטים בהצעת המחיר.",
      },
      {
        q: "האם אתם שותפים רשמיים של Verifone?",
        a: "כן. Foody הוא שותף ומפיץ רשמי של Verifone. אנחנו עוזרים להתאים מסוף מתוך משפחת Victa, כולל Victa Portable ו־Victa Mini, בהתאם לאופי הפעילות, לזמינות ולחיבור הסליקה הנדרש בישראל.",
      },
      {
        q: "אפשר לקבל הצעה גם לסליקה?",
        a: "כן. נבחן את מחזור הסליקה ואת אופן קבלת התשלומים ונכין הצעה מותאמת. העמלות והעלויות הקבועות יפורטו בהצעה; הן תלויות בספק, בסוגי הכרטיסים ובתנאי ההסכם.",
      },
      {
        q: "מה Foody נותן לרשת מסעדות?",
        a: "ניהול מסעדות תחת חשבון מורשה, כלי ייצור והכנות, מתכונים, חישוב עלות מנה, מלאי וספקים. אפשר לעבור בין הסניפים המורשים ולעקוב אחר הפעילות שלהם. את היקף הפריסה וההרשאות מתאימים לרשת.",
      },
      {
        q: "איך עוברים מהמערכת הקיימת?",
        a: "מתחילים בשיחה ובהדגמה. ממפים את התפריט או הקטלוג, את הציוד, הסליקה והסניפים, ואז מתכננים את ההקמה וההדרכה. היקף העברת הנתונים תלוי בפורמט וביכולות הייצוא של המערכת הקיימת.",
      },
    ],
  },
  demo: {
    label: "המחשה עם נתונים לדוגמה",
    tabs: ["קופה", "ייצור", "Food Cost"],
    title: "יום טוב, צוות Foody",
    branch: "סניף לדוגמה · תל אביב",
    order: "הזמנה חדשה",
    table: "שולחן 08",
    items: ["סלט ים תיכוני", "כריך הבית", "קפה הפוך", "מיץ תפוזים"],
    total: "סה״כ",
    pay: "לתשלום",
    takeaway: "איסוף עצמי",
    dinein: "ישיבה במקום",
    production: "תוכנית הייצור",
    today: "היום במטבח",
    prep: ["רוטב עגבניות", "ירקות חתוכים", "בצק לפוקאצ׳ה"],
    quantity: ["12 ליטר", "8 ק״ג", "40 יחידות"],
    statuses: ["הושלם", "בהכנה", "מתוכנן"],
    cost: "עלות מנה",
    price: "מחיר מכירה ללא מע״מ",
    ingredients: "עלות חומרי גלם",
    margin: "יתרה אחרי חומרי גלם",
    target: "יעד Food Cost",
    costNote: "דוגמה להמחשה. היתרה אינה כוללת שכר, שכירות והוצאות נוספות.",
  },
  pricing: pricing.he,
  contact: {
    title: "נתאם הדגמה?",
    description: "נחזור אליכם כדי להציג את הכלים שמתאימים לעסק שלכם ולפרט את מחירי המנוי ותמיכת הפרימיום. הקמה והדרכה כלולות במנוי.",
    firstName: "שם פרטי",
    lastName: "שם משפחה",
    email: "כתובת אימייל",
    phone: "טלפון",
    business: "שם העסק",
    sector: "סוג העסק",
    select: "בחרו סוג עסק",
    volume: "מספר עסקאות חודשי",
    optional: "לא חובה",
    sectors: ["מסעדה או בית קפה", "רשת מסעדות", "חנות או עסק", "עסק אחר"],
    volumes: [
      "פחות מ־500",
      "500–1,000",
      "1,000–3,000",
      "יותר מ־3,000",
      "העסק בהקמה",
    ],
    submit: "שליחת בקשה להדגמה",
    sending: "שולחים את הבקשה…",
    success: "הבקשה התקבלה. הצוות שלנו יחזור אליכם לתיאום הדגמה.",
    error: "הבקשה לא נשלחה. נסו שוב או כתבו לנו באימייל.",
    consent:
      "בשליחת הטופס אתם מבקשים שניצור קשר בנוגע ל־Foody. פרטים נוספים במדיניות הפרטיות.",
    required: "שדות המסומנים בכוכבית הם חובה.",
    emailLink: "מעדיפים לכתוב לנו?",
  },
};

type Copy = typeof he;

const fr: Copy = {
  home: {
    title: "est un logiciel de gestion de restaurant en Israël.",
    included: "Mise en service et formation incluses",
    description:
      "Caisse, commandes en ligne et gestion de cuisine. Choisissez vos modules à la carte, sans abonnement de base.",
    retailLink: "Caisse boutique",
    management: "Gestion de restaurant",
    dishCost: "Combien coûte vraiment ce plat ?",
    costText:
      "Le prix d’un ingrédient augmente ? Avec Foody Kitchen, vérifiez son effet sur le coût de la recette, consultez vos stocks et préparez vos prochains achats.",
    calculate: "Calculer mon coût matière",
    founders: ["Par des restaurateurs,", "pour des restaurateurs."],
    storyLink: "Notre histoire",
    storyTitle: "L’histoire de Foody",
    intro: "Comment servez-vous vos clients ?",
    introText:
      "Au comptoir, à table ou dans plusieurs établissements : commencez avec les outils dont vous avez besoin et faites évoluer votre équipement.",
    sectorText: [
      "Les commandes, la salle et la cuisine au même rythme.",
      "Production, matières premières et fournisseurs sous contrôle.",
      "Une caisse simple. Un paiement fluide. Même sur un petit comptoir.",
    ],
    platformTitle: "Une plateforme. Trois modules.\nÀ vous de choisir.",
    platformText:
      "Vous avez déjà une caisse ? Gardez-la et démarrez avec la vente en ligne ou la gestion de cuisine. Toute synchronisation avec votre caisse nécessite une vérification de compatibilité et un devis.",
    featureTitles: [
      "Caisse et service en salle",
      "Commandes en ligne",
      "Gestion de cuisine et des stocks",
    ],
    featureTexts: [
      "Ouvrez une table, prenez les commandes et partagez l’addition sur iPad ou Android. La commande par QR à table est incluse.",
      "Recevez les commandes à emporter et en livraison sur votre site. Gérez-les séparément de votre caisse actuelle.",
      "Calculez le coût de vos plats à partir de vos recettes et prix d’achat. Suivez les stocks et planifiez les préparations sans connecter de caisse.",
    ],
    opsTitle: "Plusieurs adresses.\nLe même souci du détail.",
    opsText:
      "Un réseau solide commence par des opérations maîtrisées. Planifiez la production, suivez vos coûts, gérez les fournisseurs et comparez le prévu au réalisé.",
    opsItems: [
      "Plans de production et préparations",
      "Coût matière et pertes",
      "Stocks et commandes fournisseurs",
      "Accès par établissement et par rôle",
    ],
    opsCta: "La solution pour les réseaux",
    paymentsTitle: "Vos conditions de slika\nméritent aussi mieux.",
    paymentsText:
      "Nous négocions des offres de slika compétitives selon votre volume, votre activité et vos canaux de vente. Une proposition claire qui distingue logiciel, matériel et traitement des paiements.",
    paymentsCta: "Obtenir une offre de slika",
    providerNote:
      "Prestataire choisi selon le pays, l’activité et le contrat de paiement. Stancer est proposé sur ses marchés pris en charge.",
    providers: [
      "Terminaux et paiements",
      "Slika en Israël",
      "Paiements et documents",
      "Paiements sur marchés compatibles",
    ],
    faq: [
      {
        q: "Puis-je envoyer les confirmations de commande depuis mon adresse Gmail ?",
        a: "Si Gmail est proposé, le propriétaire peut le connecter dans FoodyAdmin sous Paramètres → E-mails → Expéditeur. Foody Mail vérifie l’adresse et demande l’autorisation d’envoyer les confirmations, les bons de commande aux fournisseurs et les plannings de livraison. Cette autorisation ne permet pas de lire votre boîte de réception. Vous pouvez revenir à Foody à tout moment.",
      },
      {
        q: "Foody est-il réservé aux restaurants ?",
        a: "Non. La caisse et les paiements s’adressent aussi aux boutiques et petites entreprises. Les restaurants disposent en plus de fonctions pour la salle, les commandes, la cuisine, la production, le food cost et les fournisseurs. La démo permet de vérifier les outils et le matériel adaptés à votre métier.",
      },
      {
        q: "Puis-je garder mon matériel actuel ?",
        a: "Lors de la démo, nous vérifions le modèle de votre tablette, sa version logicielle, votre imprimante, votre terminal et votre prestataire de paiement. Vous saurez quels appareils conserver ou remplacer avant l’installation.",
      },
      {
        q: "Qui peut m’aider en plein service ?",
        a: "Précisez vos horaires de service lors de la démo. L’équipe Foody peut proposer un support premium en option, avec des horaires et des délais de réponse précisés sur le devis. Les services cloud et les paiements connectés nécessitent une connexion Internet.",
      },
      {
        q: "Êtes-vous partenaire officiel Verifone ?",
        a: "Oui. Foody est partenaire et distributeur officiel Verifone. Nous vous accompagnons dans le choix de la gamme Victa, notamment Victa Portable et Victa Mini, selon vos usages, la disponibilité et le prestataire de paiement en Israël.",
      },
      {
        q: "Pouvez-vous proposer un contrat de slika ?",
        a: "Oui. Nous étudions votre volume et vos modes d’encaissement pour établir une offre adaptée. Les commissions et frais fixes sont détaillés dans la proposition. Ils dépendent du prestataire, des cartes et des conditions du contrat.",
      },
      {
        q: "Quels outils pour une chaîne de restaurants ?",
        a: "Un accès à plusieurs restaurants autorisés, des plans de production, des recettes, le calcul du coût matière, les stocks et les fournisseurs. Vous passez d’un établissement à l’autre pour suivre son activité. Le déploiement et les droits sont adaptés à votre réseau.",
      },
      {
        q: "Comment changer de système ?",
        a: "Nous commençons par une démo et un état des lieux : carte ou catalogue, matériel, paiements et établissements. Nous préparons ensuite l’installation et la formation. La reprise de données dépend des formats et des exports de votre système actuel.",
      },
    ],
  },
  demo: {
    label: "Illustration avec données de démonstration",
    tabs: ["Caisse", "Production", "Food cost"],
    title: "Bonjour, équipe Foody",
    branch: "Établissement démo · Tel Aviv",
    order: "Nouvelle commande",
    table: "Table 08",
    items: [
      "Salade méditerranéenne",
      "Sandwich maison",
      "Cappuccino",
      "Jus d’orange",
    ],
    total: "Total",
    pay: "Encaisser",
    takeaway: "À emporter",
    dinein: "Sur place",
    production: "Plan de production",
    today: "Aujourd’hui en cuisine",
    prep: ["Sauce tomate", "Légumes découpés", "Pâte à focaccia"],
    quantity: ["12 litres", "8 kg", "40 portions"],
    statuses: ["Terminé", "En préparation", "Planifié"],
    cost: "Coût d’un plat",
    price: "Prix de vente HT",
    ingredients: "Coût des ingrédients",
    margin: "Reste après ingrédients",
    target: "Objectif food cost",
    costNote:
      "Exemple illustratif. Le solde exclut les salaires, le loyer et les autres charges.",
  },
  pricing: pricing.fr,
  contact: {
    title: "Planifions votre démo.",
    description: "Nous vous rappellerons pour vous montrer les outils adaptés à votre établissement et détailler le prix de l’abonnement et du support premium. La mise en service et la formation sont incluses.",
    firstName: "Prénom",
    lastName: "Nom",
    email: "Adresse e-mail",
    phone: "Téléphone",
    business: "Nom de l’entreprise",
    sector: "Votre activité",
    select: "Choisir une activité",
    volume: "Transactions mensuelles",
    optional: "Facultatif",
    sectors: [
      "Restaurant ou café",
      "Chaîne de restaurants",
      "Commerce ou boutique",
      "Autre activité",
    ],
    volumes: [
      "Moins de 500",
      "500–1 000",
      "1 000–3 000",
      "Plus de 3 000",
      "En cours de création",
    ],
    submit: "Demander ma démonstration",
    sending: "Envoi en cours…",
    success:
      "Votre demande a bien été reçue. Notre équipe vous recontactera pour organiser la démo.",
    error:
      "Votre demande n’a pas été envoyée. Réessayez ou contactez-nous par e-mail.",
    consent:
      "En envoyant ce formulaire, vous demandez à être contacté au sujet de Foody. Consultez notre politique de confidentialité.",
    required: "Les champs marqués d’un astérisque sont obligatoires.",
    emailLink: "Vous préférez nous écrire ?",
  },
};

const en: Copy = {
  home: {
    title: "is restaurant management software built for Israel.",
    included: "Setup and training included",
    description:
      "Choose restaurant POS, online ordering or kitchen management. Each works on its own, with no base subscription.",
    retailLink: "Retail POS",
    management: "Restaurant management",
    dishCost: "What does each dish really cost?",
    costText:
      "When an ingredient price rises, use Foody Kitchen to see how it affects the cost of a dish. Check stock levels and plan your next order.",
    calculate: "Calculate my food cost",
    founders: ["Built by restaurateurs,", "for restaurateurs."],
    storyLink: "Our story",
    storyTitle: "The story of Foody",
    intro: "How do you serve your customers?",
    introText:
      "At the counter, at the table or across locations. Start with what you need today and add tools as your business grows.",
    sectorText: [
      "Your orders, front of house and kitchen in sync.",
      "Production, ingredients and suppliers. Control in every detail.",
      "A simple POS and a smooth checkout. Even on a small counter.",
    ],
    platformTitle: "One platform. Three modules.\nYour choice.",
    platformText:
      "Already have a POS? Keep it and start with online ordering or kitchen management. Syncing with your existing POS requires a compatibility check and a separate quote.",
    featureTitles: [
      "Restaurant POS",
      "Online ordering",
      "Kitchen and inventory management",
    ],
    featureTexts: [
      "Open tables, take orders and split bills on iPad or Android. Table QR ordering is included.",
      "Accept pickup and delivery orders on your own website and manage them separately from your current POS.",
      "Cost each dish using your recipes and purchase prices. Check inventory and plan prep without connecting a POS.",
    ],
    opsTitle: "More locations.\nThe same attention to detail.",
    opsText:
      "Strong restaurant groups start with well-run operations. Plan production, track costs, manage suppliers and compare what you planned with what actually happened.",
    opsItems: [
      "Production plans and preparations",
      "Ingredient costs and waste",
      "Stock and supplier orders",
      "Access by location and role",
    ],
    opsCta: "Built for restaurant groups",
    paymentsTitle: "Your processing terms\ncould use an upgrade, too.",
    paymentsText:
      "We put together competitive processing proposals around your turnover, business and sales channels. Get a clear breakdown of software, hardware and payment fees.",
    paymentsCta: "Get a processing proposal",
    providerNote:
      "Provider selection depends on country, business and processing agreement. Stancer is offered in its supported markets.",
    providers: [
      "Terminals and payments",
      "Processing in Israel",
      "Payments and documents",
      "Payments in supported markets",
    ],
    faq: [
      {
        q: "Can I send order confirmations from my own Gmail account?",
        a: "Where Gmail is available, the restaurant owner can connect it in FoodyAdmin under Settings → Emails → Sender. Foody Mail verifies the address and requests permission to send confirmations, supplier orders and delivery schedules. It cannot read your inbox. You can switch back to Foody at any time.",
      },
      {
        q: "Is Foody only for restaurants?",
        a: "No. Foody POS and payments also serve shops and small businesses. Restaurants have additional tools for tables, orders, kitchen operations, production, food cost and suppliers. Your demo helps establish which workflows and devices fit your business.",
      },
      {
        q: "Can I keep my current equipment?",
        a: "During the demo, we check your tablet model, operating system, printer, terminal and payment provider. You can then see what to keep or replace before installation.",
      },
      {
        q: "Who can help during a busy shift?",
        a: "Tell us your opening hours during the demo. The Foody team can quote optional premium support with agreed coverage hours and response times. Cloud services and connected payments require internet access.",
      },
      {
        q: "Are you an official Verifone partner?",
        a: "Yes. Foody is an official Verifone partner and reseller. We help you choose from the Victa family, including Victa Portable and Victa Mini, based on your workflow, availability and compatible payment processing in Israel.",
      },
      {
        q: "Can you provide a processing agreement?",
        a: "Yes. We review your turnover and how you take payments to prepare a tailored proposal. Processing rates and fixed fees are detailed in your offer and depend on the provider, card types and agreement.",
      },
      {
        q: "What does Foody offer restaurant groups?",
        a: "Access to multiple authorized restaurants, production plans, recipes, ingredient costing, inventory and suppliers. Switch between your authorized locations to follow their activity. Deployment and permissions are adapted to your group.",
      },
      {
        q: "How do I switch from my current system?",
        a: "We start with a conversation and demo, map your menu or catalogue, equipment, payments and locations, then plan setup and training. Data migration depends on the formats and export options available in your current system.",
      },
    ],
  },
  demo: {
    label: "Illustration with sample data",
    tabs: ["Point of sale", "Production", "Food cost"],
    title: "Hello, team Foody",
    branch: "Demo location · Tel Aviv",
    order: "New order",
    table: "Table 08",
    items: [
      "Mediterranean salad",
      "House sandwich",
      "Cappuccino",
      "Orange juice",
    ],
    total: "Total",
    pay: "Take payment",
    takeaway: "Pickup",
    dinein: "Dine in",
    production: "Production plan",
    today: "Today in the kitchen",
    prep: ["Tomato sauce", "Prepared vegetables", "Focaccia dough"],
    quantity: ["12 litres", "8 kg", "40 portions"],
    statuses: ["Complete", "In progress", "Planned"],
    cost: "Cost per dish",
    price: "Selling price excl. VAT",
    ingredients: "Ingredient cost",
    margin: "Remaining after ingredients",
    target: "Food cost target",
    costNote:
      "Illustrative example. The remainder excludes wages, rent and other expenses.",
  },
  pricing: pricing.en,
  contact: {
    title: "Let’s plan your demo.",
    description: "We’ll call to show you the tools that fit your business and explain subscription and premium support costs. Setup and training are included.",
    firstName: "First name",
    lastName: "Last name",
    email: "Email address",
    phone: "Phone number",
    business: "Business name",
    sector: "Business type",
    select: "Choose your business type",
    volume: "Monthly transactions",
    optional: "Optional",
    sectors: [
      "Restaurant or café",
      "Restaurant group",
      "Shop or business",
      "Other business",
    ],
    volumes: [
      "Under 500",
      "500–1,000",
      "1,000–3,000",
      "Over 3,000",
      "Opening soon",
    ],
    submit: "Request my demo",
    sending: "Sending your request…",
    success:
      "Your request has been received. Our team will get in touch to arrange your demo.",
    error: "Your request wasn’t sent. Please try again or contact us by email.",
    consent:
      "By sending this form you are asking us to contact you about Foody. Read more in our privacy policy.",
    required: "Fields marked with an asterisk are required.",
    emailLink: "Prefer to email us?",
  },
};

export const marketing: Record<Lang, Copy> = { he, fr, en };
