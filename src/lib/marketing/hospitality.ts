import type { Lang } from "@/lib/seo";

type Example = { title: string; body: string };
type Moment = Example & { when: string };
type Scene = Moment & { detail: string; alt: string };
type HospitalityCopy = {
  market: string;
  headline: string;
  lead: string;
  explore: string;
  day: string;
  moments: Record<"inventory" | "promotions" | "shifts", Moment>;
  enlarge: string;
  hardware: string;
  devices: Record<"pos" | "hardware" | "equipment", string>;
  workstation: string;
  plans: string;
  choose: string;
  scope: Record<"restaurant" | "ordering" | "kitchen", string>;
  terms: string;
  questions: { q: string; a: string }[];
  dinner: string;
  dinnerIntro: string;
  scenes: {
    table: Scene & { guestAlt: string; guestLabel: string };
    pass: Scene;
    payment: Scene;
  };
  start: string;
  preparation: string;
  checks: Record<"pos" | "equipment" | "payments", Example>;
};

/** Situations from a typical service, separate from the individual procedure guides. */
export const hospitality: Record<Lang, HospitalityCopy> = {
  he: {
    market: "פתרונות לעסקי מזון בישראל",
    headline: "מהדלפק ועד המטבח, כלים לניהול המסעדה שלכם.",
    lead: "המלצר פותח שולחן במרפסת, לקוח מזמין מהאתר ובמטבח כבר מכינים את המנה הבאה. בחרו איך לקבל הזמנות, להעביר אותן להכנה ולעקוב אחרי המכירות בסוף המשמרת.",
    explore: "לפי סוג העסק",
    day: "שלוש החלטות ביום עבודה אחד",
    moments: {
      inventory: {
        when: "לפני הפתיחה",
        title: "כמה עגבניות להזמין?",
        body: "לפני שמתקשרים לספק, בודקים ב־Foody Kitchen כמה קילו רשומים במלאי ומה המחיר לקילו. משווים לכמות שצריך להכנות של מחר ומזמינים את ההפרש.",
      },
      promotions: {
        when: "בצהריים",
        title: "איזה מבצע כדאי להמשיך?",
        body: "תנו קוד אחד להנחה על ארוחת הצהריים וקוד אחר למשלוח חינם. השוו כמה פעמים השתמשו בכל קוד לפני שתבחרו את המבצע הבא.",
      },
      shifts: {
        when: "בסוף המשמרת",
        title: "איפה צריך עוד זוג ידיים?",
        body: "בדוח המשמרת רואים כמה שעות עבד כל אחד, בכמה שולחנות טיפל ומה היו המכירות שלו. השתמשו בנתונים כדי לחלק את העבודה במשמרת הבאה.",
      },
    },
    enlarge: "להגדלת צילום המסך",
    hardware: "איזה ציוד מתאים לכל עמדה?",
    devices: {
      pos: "בדלפק אפשר לעבוד עם אייפד או טאבלט אנדרואיד תואם. נבדוק את הדגם ואת גרסת המערכת לפני ההתקנה.",
      hardware: "בדלפק אפשר להציב מסוף Victa Mini. עם Victa Portable המלצר לוקח הזמנה, מקבל תשלום ומדפיס קבלה ליד השולחן.",
      equipment: "במטבח אפשר להציג הזמנות על מסך או להדפיס בונים. הדפסת בונים היא תוספת בתשלום לפי הצעת מחיר.",
    },
    workstation: "הזמנה במסוף נייד של וריפון ליד שולחן במסעדה",
    plans: "עם מה מתחילים?",
    choose: "אפשר לבחור כל מודול בנפרד או לשלב כמה מודולים. ההקמה וההדרכה כלולות במנוי.",
    scope: {
      restaurant: "שתי עמדות קופה פעילות, מפת שולחנות, הזמנה בסריקת קוד QR בשולחן ופיצול חשבון.",
      ordering: "אתר הזמנות משלכם לאיסוף עצמי ולמשלוחים. אפשר לקבל הזמנות גם אם נשארים עם הקופה הקיימת.",
      kitchen: "מתכונים, חישוב עלות מנה, מלאי ורכש. המנוי כולל גישת שף אחת ורישיון למסך מטבח אחד.",
    },
    terms: "המחירים לכל מודול בנפרד. ציוד, סליקה ותוספות בתשלום נפרד. במחירון המלא תמצאו גם חבילות משולבות.",
    questions: [
      { q: "האם צריך אתר הזמנות כדי להזמין בשולחן עם קוד QR?", a: "הזמנה בסריקת קוד QR ליד השולחן כלולה ב־Foody Restaurant. אם רוצים לקבל הזמנות מהאתר לאיסוף עצמי או למשלוח, אפשר להוסיף את Foody Online." },
      { q: "מה כדאי להכין להדגמה?", a: "הביאו תפריט לדוגמה עם תוספות, רשימה של הציוד הקיים והזמנה אופיינית לשעת העומס. כך נוכל לבדוק יחד אילו עמדות צריך ומה מגיע למטבח." },
    ],
    dinner: "ערב אחד בשולחן 12",
    dinnerIntro: "שני סועדים מתיישבים במרפסת. אחד מבקש המבורגר בלי בצל, השני רוצה להזמין שתייה בעצמו. כך נראית ההזמנה מהרגע שהשולחן נפתח ועד התשלום.",
    scenes: {
      table: {
        when: "קבלת הזמנה",
        title: "המלצר בטאבלט, הסועד בטלפון.",
        body: "ב־Foody POS המלצר פותח את שולחן 12 ומוסיף לדניאל המבורגר בלי בצל. נועם סורק את קוד ה־QR שעל השולחן ומזמין לימונדה מהטלפון.",
        detail: "נועם רואה מי יושב בשולחן, מה כל אחד הזמין ומה הסכום הכולל לתשלום. הזמנה בקוד QR כלולה במנוי הקופה.",
        alt: "שולחן 12 בטאבלט עם Foody POS. שני סועדים, המבורגר בלי בצל ולימונדה, בסך 84 ₪",
        guestAlt: "שולחן 12 בטלפון אחרי סריקת הקוד. ההמבורגר של דניאל בהכנה והלימונדה של נועם מוכנה. סך הכול 84 ₪",
        guestLabel: "מסך הסועד",
      },
      pass: {
        when: "הכנה במטבח",
        title: "הלימונדה מוכנה. מה עם ההמבורגר?",
        body: "מגדירים לאיזו עמדה תגיע כל מנה. במסך המטבח אפשר לסמן פריט מוכן ולהשאיר את שאר ההזמנה פתוחה עד לסיום ההכנה.",
        detail: "מנוי Foody Kitchen כולל רישיון למסך מטבח אחד. אם הצוות מעדיף בונים מודפסים, אפשר להוסיף הדפסה בתשלום לאחר בדיקת הציוד.",
        alt: "הזמנות פתוחות לפי עמדות הכנה במסך המטבח",
      },
      payment: {
        when: "תשלום בשולחן",
        title: "חשבון אחד, שני משלמים.",
        body: "מפצלים את החשבון בקופה ובודקים כמה נשאר לשלם אחרי כל חיוב. במסוף Victa Portable אפשר גם לקבל הזמנה, לסלוק כרטיס ולהדפיס קבלה ליד השולחן.",
        detail: "סוגרים את השולחן אחרי שמוודאים שהתשלומים אושרו והיתרה התאפסה. המסוף ושירותי הסליקה כרוכים בתשלום נפרד.",
        alt: "מסוף Victa Portable עם מסך ההזמנות של Foody ליד השולחן",
      },
    },
    start: "לפני המשמרת הראשונה",
    preparation: "שתי עמדות קופה כלולות במנוי. לדוגמה, אפשר להציב אחת ליד הבר ולעבוד עם השנייה במרפסת. נתחיל מהתפריט וממפת השולחנות שלכם.",
    checks: {
      pos: { title: "מכינים את הקופה", body: "נקלוט את התפריט שתעבירו, נגדיר את מפת השולחנות ונבדוק את הטאבלטים שלכם." },
      equipment: { title: "בודקים הזמנה במטבח", body: "נעביר הזמנה עם שינוי במנה ונבדוק יחד מה רואים בכל עמדה לפי המסכים או המדפסות שבחרתם." },
      payments: { title: "מתרגלים עם הצוות", body: "נבדוק את התאימות לספק הסליקה ונתרגל פיצול חשבון ואישור תשלום. ההקמה וההדרכה כלולות במנוי." },
    },
  },
  fr: {
    market: "Restaurants et cafés en Israël",
    headline: "Votre restaurant, du comptoir à la cuisine.",
    lead: "Une table s’installe en terrasse, un client commande sur votre site et le coup de feu commence. Découvrez comment prendre les commandes, organiser la préparation et faire le point sur les ventes en fin de service.",
    explore: "Mon activité",
    day: "Trois décisions au fil de la journée",
    moments: {
      inventory: {
        when: "Avant l’ouverture",
        title: "Combien de tomates commander ?",
        body: "Avant d’appeler votre fournisseur, vérifiez les kilos en stock et le prix au kilo dans Foody Kitchen. Comparez avec les quantités à préparer demain pour commander ce qui manque.",
      },
      promotions: {
        when: "Au déjeuner",
        title: "Quelle offre reconduire ?",
        body: "Attribuez un code à la remise du midi et un autre à la livraison offerte. Comparez leur nombre d’utilisations avant de choisir l’offre de la semaine prochaine.",
      },
      shifts: {
        when: "Après le service",
        title: "Où prévoir du renfort ?",
        body: "Pour chaque membre de l’équipe, rapprochez les heures travaillées du nombre de tables servies et des ventes. Vous avez de quoi revoir la répartition des tables pour le prochain service.",
      },
    },
    enlarge: "Agrandir la capture",
    hardware: "Quel matériel pour chaque poste ?",
    devices: {
      pos: "Au comptoir, utilisez un iPad ou une tablette Android compatible. Nous vérifions le modèle et la version du système avant l’installation.",
      hardware: "Installez le Victa Mini au comptoir. En salle, le Victa Portable permet de prendre la commande, d’encaisser et d’imprimer le reçu à table.",
      equipment: "En cuisine, choisissez entre l’affichage des commandes sur écran et les bons papier. L’impression des bons est une option payante sur devis.",
    },
    workstation: "Prise de commande à table sur un terminal mobile Verifone",
    plans: "Par où commencer ?",
    choose: "Choisissez un module seul ou combinez-en plusieurs. La mise en service et la formation sont incluses dans votre abonnement.",
    scope: {
      restaurant: "Deux postes de caisse actifs, plan de salle, commande par QR code à table et partage de l’addition.",
      ordering: "Votre site de commande pour le retrait et la livraison. Vous pouvez conserver votre caisse actuelle.",
      kitchen: "Recettes, coût matière, stocks et achats. Le module comprend un accès chef et une licence pour un écran cuisine.",
    },
    terms: "Tarifs des modules pris séparément. Matériel, services de paiement et options en supplément. Retrouvez aussi les offres groupées dans le tarif complet.",
    questions: [
      { q: "Faut-il un site de commande pour proposer le QR code à table ?", a: "La commande par QR code à table est incluse dans Foody Restaurant. Ajoutez Foody Online si vous souhaitez aussi recevoir des commandes sur votre site pour le retrait ou la livraison." },
      { q: "Que préparer pour une démonstration ?", a: "Apportez un exemple de menu avec ses suppléments, la liste de vos appareils et une commande typique du coup de feu. Nous pourrons vérifier ensemble les postes nécessaires et ce que reçoit la cuisine." },
    ],
    dinner: "Un soir à la table 12",
    dinnerIntro: "Deux clients s’installent en terrasse. L’un demande un burger sans oignons. L’autre souhaite commander sa boisson lui-même. Suivez leur commande jusqu’au règlement.",
    scenes: {
      table: {
        when: "Prise de commande",
        title: "Le serveur sur tablette, le client sur son téléphone.",
        body: "Sur sa tablette, le serveur ouvre la table 12 dans Foody POS et ajoute le burger de Daniel, sans oignons. Noam scanne le QR code de la table et commande une limonade.",
        detail: "Sur son téléphone, Noam voit qui est à table, ce que chacun a commandé et le total de l’addition. La commande par QR code est incluse dans l’abonnement à la caisse.",
        alt: "Table 12 dans Foody POS sur tablette. Deux couverts, un burger sans oignons et une limonade pour 84 ₪.",
        guestAlt: "Table 12 après le scan. Le burger de Daniel est en cuisine, la limonade de Noam est prête. Total de 84 ₪.",
        guestLabel: "Vue client",
      },
      pass: {
        when: "En cuisine",
        title: "La limonade est prête. Et le burger ?",
        body: "Définissez quel poste reçoit chaque article. Sur l’écran cuisine, l’équipe peut marquer la boisson comme prête et garder le burger en préparation.",
        detail: "Foody Kitchen inclut une licence pour un écran cuisine. Si votre équipe préfère les bons papier, l’impression est une option payante après vérification du matériel.",
        alt: "Bons en cours par poste de préparation sur l’écran cuisine",
      },
      payment: {
        when: "Paiement à table",
        title: "Une addition, deux règlements.",
        body: "Partagez l’addition en caisse et vérifiez le solde après chaque règlement. Avec le Victa Portable, le serveur peut prendre une commande, encaisser par carte et imprimer le reçu à table.",
        detail: "Fermez la table une fois les paiements confirmés et le solde à zéro. Le terminal et les services de paiement sont facturés séparément.",
        alt: "L’écran de commande Foody sur un Victa Portable en salle",
      },
    },
    start: "Avant votre premier service",
    preparation: "Deux postes de caisse sont inclus. Vous pouvez en garder un au bar et confier le second au serveur en terrasse. Partons de votre carte et de votre plan de salle.",
    checks: {
      pos: { title: "Préparer la caisse", body: "Nous importons le menu que vous fournissez, configurons le plan de salle et vérifions vos tablettes." },
      equipment: { title: "Passer une commande test", body: "Envoyez un plat avec une modification. Vérifiez ce qui arrive à chaque poste, sur les écrans ou les imprimantes que vous avez choisis." },
      payments: { title: "Former l’équipe", body: "Nous vérifions la compatibilité de votre prestataire de paiement. Exercez-vous au partage de l’addition et à la confirmation du règlement. Mise en service et formation incluses." },
    },
  },
  en: {
    market: "Restaurants and cafés in Israel",
    headline: "Your restaurant, from the counter to the kitchen.",
    lead: "A party takes a seat on the terrace, a pickup order comes in online and lunch service is underway. See how to take orders, coordinate prep and review sales at the end of the shift.",
    explore: "My business",
    day: "Three decisions in a day’s service",
    moments: {
      inventory: {
        when: "Before opening",
        title: "How many tomatoes should I order?",
        body: "Check the kilos on hand and the price per kilo in Foody Kitchen before you call your supplier. Compare the count with tomorrow’s prep list and order the difference.",
      },
      promotions: {
        when: "At lunch",
        title: "Which offer should I run again?",
        body: "Give your lunch discount and your free delivery offer different codes. Compare how often customers used each one before choosing next week’s offer.",
      },
      shifts: {
        when: "After service",
        title: "Who could use an extra hand?",
        body: "See the hours each person worked alongside the tables they served and their sales. Use those figures when assigning tables for the next shift.",
      },
    },
    enlarge: "Enlarge screenshot",
    hardware: "What goes at each station?",
    devices: {
      pos: "Use a compatible iPad or Android tablet at the counter. We check the model and operating system version before setup.",
      hardware: "Keep a Victa Mini at the counter. On the floor, servers can take orders, accept payment and print receipts at the table with a Victa Portable.",
      equipment: "Choose between a kitchen display and paper tickets. Kitchen ticket printing is a paid add-on with a separate quote.",
    },
    workstation: "Taking a tableside order on a portable Verifone terminal",
    plans: "Where should you start?",
    choose: "Choose one module or combine several. Setup and training are included in your subscription.",
    scope: {
      restaurant: "Two active registers, a floor plan, QR code ordering at the table and split bills.",
      ordering: "Your own website for pickup and delivery orders. You can keep your current POS.",
      kitchen: "Recipes, food costs, inventory and purchasing. Includes one chef account and one kitchen display licence.",
    },
    terms: "Prices are for individual modules. Hardware, payment services and add-ons cost extra. See full pricing for bundles.",
    questions: [
      { q: "Do I need an ordering website for QR codes at the table?", a: "Table QR ordering comes with Foody Restaurant. Add Foody Online to take pickup or delivery orders through your own website." },
      { q: "What should I bring to a demo?", a: "Bring a sample menu with modifiers, a list of your devices and a typical rush-hour order. We can check which stations you need and what reaches the kitchen." },
    ],
    dinner: "An evening at table 12",
    dinnerIntro: "Two guests sit down on the terrace. One asks for a burger without onions. The other wants to order a drink from their phone. Follow the order through to payment.",
    scenes: {
      table: {
        when: "Taking the order",
        title: "The server has a tablet. The guest has a phone.",
        body: "On the tablet, the server opens table 12 in Foody POS and adds Daniel’s burger without onions. Noam scans the QR code on the table and orders a lemonade.",
        detail: "On the phone, Noam can see who’s at the table, what each guest ordered and the total bill. QR ordering is included in the POS subscription.",
        alt: "Table 12 in Foody POS on a tablet. Two guests, a burger without onions and a lemonade for ₪84.",
        guestAlt: "Table 12 after scanning the QR code. Daniel’s burger is in the kitchen and Noam’s lemonade is ready. The total is ₪84.",
        guestLabel: "Guest view",
      },
      pass: {
        when: "In the kitchen",
        title: "The lemonade is ready. What about the burger?",
        body: "Choose which station receives each item. On the kitchen display, the team can mark the drink ready while the burger stays in progress.",
        detail: "Foody Kitchen includes one kitchen display licence. If your team prefers paper tickets, printing is a paid add-on subject to a hardware check.",
        alt: "Open tickets by prep station on the kitchen display",
      },
      payment: {
        when: "At checkout",
        title: "One bill, two payments.",
        body: "Split the bill at the POS and check the balance after each payment. With a Victa Portable, servers can take an order, accept a card payment and print the receipt at the table.",
        detail: "Close the table once payments are confirmed and the balance is zero. The terminal and payment services are billed separately.",
        alt: "The Foody order screen on a Victa Portable at the table",
      },
    },
    start: "Before your first service",
    preparation: "Two registers are included. Keep one at the bar and give the other to the server on the terrace. Start with your own menu and floor plan.",
    checks: {
      pos: { title: "Set up the POS", body: "We import the menu you provide, set up your floor plan and check your tablets." },
      equipment: { title: "Try a test order", body: "Send a dish with a modifier. Check what reaches each station on your chosen displays or printers." },
      payments: { title: "Train the team", body: "We check compatibility with your payment provider. Practise splitting the bill and confirming payment. Setup and training are included." },
    },
  },
};
