import type { Lang } from "@/lib/seo";
import type { ProductSlug } from "./products";

type Benefit = [heading: string, detail: string];
type Copy = {
  title: string;
  headline: string;
  description: string;
  caption: string;
  benefits: [Benefit, Benefit, Benefit];
};
type ProductPage = Record<Lang, Copy> & {
  photo: (lang: Lang) => string;
  capture: (lang: Lang) => string;
  related: [ProductSlug, ProductSlug];
  offer?: "restaurant" | "kitchen" | "ordering";
};

const admin = (key: string) => (lang: Lang) => `/assets/product/features/${key}-${lang}.png`;
const scene = (key: string) => () => `/assets/marketing/${key}.webp`;

// Commercial copy stays on the server. The shared navigation imports only products.ts.
export const productPages: Record<ProductSlug, ProductPage> = {
  "qr-ordering": {
    photo: () => "/assets/img/sectors/carousel-qr.png", capture: admin("qr"),
    related: ["kitchen-display", "shifts"], offer: "restaurant",
    he: {
      title: "הזמנה לשולחן במסעדה עם קוד QR",
      headline: "עוד סיבוב? מזמינים מהשולחן.",
      description: "האורחים סורקים קוד QR, רואים את התפריט ומזמינים מהטלפון. הצוות יודע לאיזה שולחן להגיש, גם כשהמרפסת מלאה.",
      caption: "קודי QR לשולחנות במרפסת",
      benefits: [
        ["לכל שולחן קוד משלו", "הזמנה משולחן 12 מגיעה עם מספר השולחן. הצוות יודע בדיוק לאן לקחת את המנה."],
        ["תפריט בקצב של האורחים", "אפשר לעיין בתפריט ולהוסיף קינוח ברגע שמתחשק, גם כשהמלצר עסוק בשולחן אחר."],
        ["מכינים את המרפסת לשירות", "אפשר להדפיס את כל הקודים יחד או להחליף רק את השלט בשולחן אחד."],
      ],
    },
    fr: {
      title: "Commande à table par QR code pour restaurants",
      headline: "La commande part de la table.",
      description: "Vos clients scannent le QR code de leur table, consultent la carte et commandent sur leur téléphone. Même en pleine terrasse, l’équipe sait où servir.",
      caption: "Les QR codes des tables en terrasse",
      benefits: [
        ["Une table, un code", "La commande de la table 12 porte déjà son numéro. Le serveur sait où apporter les plats."],
        ["Chacun à son rythme", "Les clients peuvent choisir un dessert pendant que le serveur s’occupe de la table voisine."],
        ["La terrasse prête à ouvrir", "Imprimez les codes en une fois ou remplacez seulement celui de la table qui en a besoin."],
      ],
    },
    en: {
      title: "QR code table ordering for restaurants",
      headline: "Another round? Order from the table.",
      description: "Guests scan a QR code to browse the menu and order on their phone. Even with a full terrace, your team knows where to take each dish.",
      caption: "QR codes for the terrace tables",
      benefits: [
        ["One code per table", "An order from table 12 arrives with the table number attached. The server knows exactly where to go."],
        ["Dessert when they’re ready", "Guests can choose another course while their server looks after the next table."],
        ["Ready for service", "Print all the codes for the terrace together or replace a single table sign."],
      ],
    },
  },
  "payment-links": {
    photo: scene("service-boulangerie"), capture: admin("links"),
    related: ["invoices", "customers"],
    he: {
      title: "קישורי תשלום להזמנות קייטרינג ואירועים",
      headline: "סוגרים את היתרה מרחוק.",
      description: "ארוחת בוקר למשרד או אירוע פרטי? בהזמנת קייטרינג רואים מה כבר שולם ויוצרים קישור לתשלום היתרה דרך ספק סליקה נתמך.",
      caption: "יתרה של 700 ₪ לארוחת בוקר ל־25 איש",
      benefits: [
        ["הסכום ברור לשני הצדדים", "בהזמנה של 1,000 ₪ שכבר שולמו עליה 300 ₪, נשאר לגבות 700 ₪."],
        ["התשלום מגיע עד הלקוח", "שולחים את הקישור כדי שהלקוח יוכל לשלם מהטלפון, בלי להגיע למסעדה."],
        ["יודעים מה נשאר פתוח", "לפני שמבקשים תשלום נוסף, בודקים את האישור מספק הסליקה ואת היתרה בהזמנה."],
      ],
    },
    fr: {
      title: "Liens de paiement pour les commandes traiteur",
      headline: "Encaissez le solde à distance.",
      description: "Petit déjeuner au bureau ou réception privée, retrouvez les montants déjà versés et créez un lien pour le solde avec un prestataire de paiement compatible.",
      caption: "Un solde de 700 ₪ pour un petit déjeuner de 25 personnes",
      benefits: [
        ["Le bon montant", "Pour une réception à 1 000 ₪ avec un acompte de 300 ₪, vous voyez immédiatement les 700 ₪ restants."],
        ["Le client paie où il veut", "Partagez le lien pour que votre client puisse régler depuis son téléphone, sans se déplacer au restaurant."],
        ["Une relance au bon moment", "Vérifiez la confirmation du prestataire et le solde de la commande avant de demander un autre règlement."],
      ],
    },
    en: {
      title: "Payment links for catering orders and events",
      headline: "Collect the balance from anywhere.",
      description: "For an office breakfast or a private party, see what’s been paid and create a link for the balance with a supported payment provider.",
      caption: "A ₪700 balance for breakfast for 25 people",
      benefits: [
        ["The right amount", "A ₪300 deposit on a ₪1,000 event leaves ₪700 to collect. See both figures on the order."],
        ["Let guests pay remotely", "Share the link so your customer can pay from their phone without a trip to the restaurant."],
        ["Know when to follow up", "Check the provider’s confirmation and the order balance before requesting another payment."],
      ],
    },
  },
  invoices: {
    photo: scene("comptoir-cafe"), capture: admin("invoice"),
    related: ["payment-links", "customers"],
    he: {
      title: "חשבוניות וקבלות להזמנות במסעדה",
      headline: "החשבונית צמודה להזמנה.",
      description: "לקוח מבקש עותק אחרי ארוחת הצהריים? כשהמסמך זמין דרך חיבור SUMIT, אפשר לפתוח אותו מתוך ההזמנה ולשלוח ללקוח.",
      caption: "אפשרויות השיתוף של החשבונית להזמנה 1048",
      benefits: [
        ["מוצאים את המסמך הנכון", "מספר ההזמנה ומספר החשבונית מופיעים יחד, גם כשיש כמה הזמנות לאותו לקוח."],
        ["עותק להנהלת החשבונות", "אפשר לעיין במסמך ולהוריד קובץ PDF כשהמשרד מבקש עותק."],
        ["שולחים לכתובת המתאימה", "בוחרים כתובת מייל למשלוח או מעתיקים קישור לשיתוף עם הלקוח."],
      ],
    },
    fr: {
      title: "Factures et reçus pour les commandes du restaurant",
      headline: "Sa facture, même après le service.",
      description: "Un client réclame un justificatif après le déjeuner ? Avec SUMIT connecté, retrouvez le document disponible sur sa commande et partagez-le avec lui.",
      caption: "Les options de partage de la facture de la commande 1048",
      benefits: [
        ["La bonne référence", "Le numéro de commande et celui de la facture sont réunis, même si le client a passé plusieurs commandes."],
        ["Un exemplaire pour la compta", "Consultez le document et téléchargez le PDF quand le bureau en a besoin."],
        ["Le bon destinataire", "Choisissez l’adresse e-mail de réception ou copiez le lien à transmettre au client."],
      ],
    },
    en: {
      title: "Restaurant invoices and receipts by order",
      headline: "Find their invoice after the rush.",
      description: "A guest needs paperwork after lunch? With SUMIT connected, you can open the available document from their order and share a copy.",
      caption: "Invoice sharing options for order 1048",
      benefits: [
        ["Match the right order", "Check the order and invoice numbers together, even for guests who order several times a week."],
        ["A copy for the office", "Preview the document and download a PDF when your bookkeeper needs a copy."],
        ["Send it to the right person", "Choose the recipient’s email address or copy a link to share with the customer."],
      ],
    },
  },
  customers: {
    photo: scene("service-tel-aviv"), capture: admin("customers"),
    related: ["loyalty", "promotions"],
    he: {
      title: "ניהול לקוחות למסעדות ובתי קפה",
      headline: "מזהים את הלקוחות שחוזרים.",
      description: "תיק הלקוח מרכז את מספר ההזמנות, מועד ההזמנה האחרונה והחברות במועדון. גם מי שמתחיל משמרת עכשיו יכול לתת שירות אישי.",
      caption: "לקוחות קפה פלורה, ההזמנות שלהם והחברות במועדון",
      benefits: [
        ["מזהים לפי הטלפון", "לקוחה מתקשרת להזמין שוב? מספר הטלפון עוזר לצוות למצוא את הרשומה שלה."],
        ["מכירים את ההרגלים", "מספר ההזמנות והתאריך האחרון עוזרים להבחין בין הזמנה ראשונה לביקור קבוע."],
        ["יודעים מי כבר הצטרף", "רואים מי חבר במועדון וכמה ביקורים נצברו לפני שמציעים להצטרף."],
      ],
    },
    fr: {
      title: "Fichier clients pour restaurants et cafés",
      headline: "Reconnaissez vos habitués.",
      description: "Nombre de commandes, dernier passage et statut fidélité sont réunis dans le fichier clients. Même un nouveau serveur peut personnaliser son accueil.",
      caption: "Les commandes et le statut fidélité des clients du Café Flora",
      benefits: [
        ["Un appel, une fiche", "Une cliente rappelle pour commander ? Son numéro de téléphone aide l’équipe à retrouver sa fiche."],
        ["Une histoire à chaque table", "La date et le nombre de commandes permettent de distinguer une première visite d’un rendez-vous régulier."],
        ["Une invitation bien placée", "Voyez qui a déjà rejoint le club et combien de visites sont comptabilisées avant de proposer une inscription."],
      ],
    },
    en: {
      title: "Customer directory for restaurants and cafés",
      headline: "Know your regulars.",
      description: "Order counts, the last order date and loyalty status sit together in your customer directory. Even a new team member can give a familiar welcome.",
      caption: "Order counts and loyalty status at Flora Café",
      benefits: [
        ["Find the caller", "A customer calls to order again. Their phone number helps your team pull up the right record."],
        ["Spot repeat visits", "The latest order date and total order count distinguish a first visit from a regular lunch stop."],
        ["Make the right invitation", "Check membership and visits earned before inviting someone to join the club."],
      ],
    },
  },
  loyalty: {
    photo: scene("cafe-israel"), capture: admin("loyalty"),
    related: ["customers", "promotions"],
    he: {
      title: "מועדון לקוחות דיגיטלי למסעדות ובתי קפה",
      headline: "תנו לאורחים סיבה לחזור.",
      description: "בונים מועדון לקוחות בשם של העסק שלכם. אתם בוחרים אילו קניות מזכות בביקור, מתי מקבלים הטבה וכמה זמן היא בתוקף.",
      caption: "בקפה פלורה מקבלים 15 ₪ הנחה אחרי חמישה ביקורים",
      benefits: [
        ["הבטחה שקל לזכור", "בקפה פלורה כל הזמנה מזכה ששולמה נחשבת לביקור אחד. אחרי חמישה ביקורים מקבלים הנחה של 15 ₪."],
        ["כללים שמתאימים לעסק", "אפשר לקבוע סכום מינימום לרכישה ולבחור את תוקף ההטבה. בפלורה יש ללקוחות 30 יום לממש אותה."],
        ["כרטיס שנשאר עם האורח", "מעצבים כרטיס מועדון עם הלוגו והצבעים שלכם ומציגים אותו בארנק דיגיטלי במכשירים תומכים."],
      ],
    },
    fr: {
      title: "Programme de fidélité pour restaurants et cafés",
      headline: "Donnez envie de revenir.",
      description: "Créez un programme de fidélité à votre enseigne. Vous choisissez les achats qui comptent, la récompense et le délai pour en profiter.",
      caption: "Au Café Flora, cinq visites donnent droit à 15 ₪ de remise",
      benefits: [
        ["Une promesse facile à retenir", "Au Café Flora, chaque commande éligible payée compte pour une visite. La cinquième donne droit à 15 ₪ de remise."],
        ["Vos règles de fidélité", "Fixez un minimum d’achat et la durée de validité. Chez Flora, les habitués ont 30 jours pour profiter de leur avantage."],
        ["Une carte à vos couleurs", "Votre logo et vos couleurs accompagnent les clients dans le portefeuille numérique de leur téléphone compatible."],
      ],
    },
    en: {
      title: "Loyalty program for restaurants and cafés",
      headline: "Give guests a reason to return.",
      description: "Build a loyalty program under your own name. Choose which purchases count, what guests earn and how long they have to redeem it.",
      caption: "Five visits earn ₪15 off at Flora Café",
      benefits: [
        ["Easy to explain", "At Flora Café, every eligible paid order counts as one visit. The fifth visit earns ₪15 off."],
        ["Your own terms", "Set a minimum spend and a reward expiry. Flora gives regulars 30 days to enjoy their reward."],
        ["A card they keep", "Put your logo and colors on a membership card that guests can carry in a compatible mobile wallet."],
      ],
    },
  },
  promotions: {
    photo: scene("service-pizzeria"), capture: admin("promotions"),
    related: ["loyalty", "customers"],
    he: {
      title: "מבצעים וקודי הנחה להזמנות במסעדה",
      headline: "מה יביא את ההזמנה הבאה?",
      description: "הנחה לצהריים או משלוח חינם בערב? יוצרים קוד נפרד לכל מבצע ורואים כמה פעמים השתמשו בו בהזמנות.",
      caption: "קודי ההנחה של קפה פלורה ומספר המימושים של כל קוד",
      benefits: [
        ["מקבלים לקוחות חדשים", "אפשר לפרסם קוד היכרות כמו FLORA10 שמעניק הנחה של 10% על ההזמנה."],
        ["מתאימים את ההצעה", "בוחרים בין הנחה באחוזים למשלוח חינם וקובעים מתי המבצע יסתיים."],
        ["בודקים מה עבד", "משווים את מספר המימושים של הקודים לפני שמחליטים איזה מבצע להציע שוב."],
      ],
    },
    fr: {
      title: "Promotions et codes de réduction pour restaurants",
      headline: "Quelle offre donne envie de revenir ?",
      description: "Remise au déjeuner ou livraison offerte le soir ? Attribuez un code à chaque offre et comparez le nombre de fois où vos clients l’utilisent.",
      caption: "Les codes du Café Flora et leurs utilisations",
      benefits: [
        ["Soignez la première commande", "Diffusez un code de bienvenue comme FLORA10, qui offre 10 % sur la commande."],
        ["Variez les offres", "Choisissez entre une remise en pourcentage et la livraison offerte, puis fixez une date de fin."],
        ["Préparez la prochaine campagne", "Comparez les utilisations de chaque code avant de choisir l’offre à renouveler."],
      ],
    },
    en: {
      title: "Restaurant promotions and discount codes",
      headline: "Which offer brings guests back?",
      description: "A lunch discount or free delivery tonight? Give each offer its own code and compare how often customers redeem it.",
      caption: "Promotion codes and redemption counts at Flora Café",
      benefits: [
        ["Welcome new customers", "Share a welcome code like FLORA10 for 10% off the order."],
        ["Match the occasion", "Choose a percentage discount or free delivery and decide when the offer ends."],
        ["Plan the next campaign", "Compare redemption counts across codes to decide which offer to run again."],
      ],
    },
  },
  "kitchen-display": {
    photo: lang => `/assets/marketing/service/tickets-${lang}.webp`,
    capture: lang => `/assets/help-guides/kitchen-displays/tickets-${lang}.webp`,
    related: ["recipe-costing", "inventory"], offer: "kitchen",
    he: {
      title: "מסך מטבח KDS לניהול הזמנות במסעדה",
      headline: "מה מוכן ומה עוד על האש?",
      description: "מסך המטבח של Foody מציג לצוות את ההזמנות בעמדה ואת המנות שעדיין בהכנה. גם בשיא הלחץ כולם רואים מה נשאר להוציא.",
      caption: "כרטיסי הזמנות במסך המטבח",
      benefits: [
        ["לכל עמדה המנות שלה", "מנתבים פריטים לעמדה המתאימה כדי שבפס החם ידעו במה להתחיל."],
        ["רואים מה חסר לשולחן", "הסלט מוכן והדג עדיין על האש? מסמנים את הסלט ומשאירים את הדג פתוח."],
        ["מחזירים הזמנה למסך", "אם כרטיס נסגר מוקדם מדי, אפשר להחזיר אותו לרשימת ההכנות."],
      ],
    },
    fr: {
      title: "Écran cuisine KDS pour les commandes du restaurant",
      headline: "Qu’est-ce qui manque au passe ?",
      description: "L’écran cuisine de Foody réunit les bons de chaque poste et les plats en préparation. En plein coup de feu, chacun voit ce qui reste à envoyer.",
      caption: "Les bons de commande sur l’écran cuisine",
      benefits: [
        ["Un écran par poste", "Orientez les plats vers le poste qui les prépare. Le cuisinier au chaud voit ses priorités."],
        ["Un plat à la fois", "La salade est prête et le poisson cuit encore ? Marquez la salade et gardez le poisson en attente."],
        ["Un bon à reprendre", "Si un ticket est passé trop tôt dans les commandes terminées, rappelez-le à l’écran."],
      ],
    },
    en: {
      title: "Kitchen display system for restaurant orders",
      headline: "What’s missing at the pass?",
      description: "Foody’s kitchen display shows each station its tickets and dishes in progress. During the rush, everyone knows what still needs to go out.",
      caption: "Order tickets on the kitchen display",
      benefits: [
        ["Give each station a clear view", "Route items to the right station so the grill cook can focus on the dishes coming up."],
        ["Track each plate", "Salad ready while the fish is still cooking? Mark the salad as ready and leave the fish open."],
        ["Bring a ticket back", "Recall a completed ticket if the team closed it too early."],
      ],
    },
  },
  "recipe-costing": {
    photo: scene("cuisine-service"),
    capture: lang => `/assets/product/food-cost-${lang === "he" ? "he-dark" : lang}.png`,
    related: ["inventory", "kitchen-display"], offer: "kitchen",
    he: {
      title: "חישוב פוד קוסט וניהול מתכונים למסעדה",
      headline: "כמה עולה להכין מנה?",
      description: "מחברים בין הכמויות במתכון למחירי חומרי הגלם. רואים את העלות למנה ואת אחוז הפוד קוסט לפני שמעדכנים את התפריט.",
      caption: "עלות חומרי הגלם ביחס למחיר המנה",
      benefits: [
        ["מהמתכון לצלחת", "גם הטחינה, השמן והתוספות נכללים בחישוב כשמוסיפים אותם למתכון."],
        ["מבינים את השינוי במחיר", "כשמחיר העגבניות עולה, בודקים כמה הן מוסיפות לעלות של כל מנת סלט."],
        ["מתמחרים על בסיס נתונים", "משווים את עלות חומרי הגלם למחיר המכירה. כדי לחשב רווח נקי צריך להביא בחשבון גם שכר, שכירות והוצאות נוספות."],
      ],
    },
    fr: {
      title: "Fiches recettes et calcul du coût matière en restauration",
      headline: "Que coûte une assiette ?",
      description: "Reliez les quantités de chaque recette aux prix des ingrédients. Voyez le coût par portion et sa part dans le prix de vente avant de refaire la carte.",
      caption: "Le coût des ingrédients rapporté au prix de vente",
      benefits: [
        ["Toute la recette", "La sauce, l’huile et les garnitures comptent aussi. Intégrez-les aux quantités de la fiche recette."],
        ["Le poids d’une hausse", "Les tomates ont augmenté ? Repérez ce qu’elles coûtent dans chaque portion de salade."],
        ["Une base pour fixer vos prix", "Comparez le coût matière au prix de vente. Pour connaître le bénéfice net, tenez aussi compte des salaires, du loyer et des autres charges."],
      ],
    },
    en: {
      title: "Recipe costing and food cost for restaurants",
      headline: "What does a plate cost?",
      description: "Connect the quantities in each recipe to ingredient prices. See the cost per portion and its share of the selling price before changing your menu.",
      caption: "Ingredient cost as a share of the selling price",
      benefits: [
        ["Count the whole recipe", "Sauce, oil and garnishes add up. Include their quantities in the recipe alongside the main ingredients."],
        ["See the impact of a price rise", "Tomatoes costing more? Check how much they contribute to each side salad."],
        ["Price with context", "Compare food cost with the menu price. Net profit also depends on wages, rent and other expenses."],
      ],
    },
  },
  inventory: {
    photo: scene("epicerie-marche"), capture: admin("stock"),
    related: ["recipe-costing", "kitchen-display"], offer: "kitchen",
    he: {
      title: "ניהול מלאי ורכש למסעדות",
      headline: "מה צריך להזמין למחר?",
      description: "לפני שמתקשרים לספק, בודקים כמה נשאר במטבח, מה המחיר ליחידה ומה שווי המלאי של כל חומר גלם.",
      caption: "כמויות, מחיר ליחידה ושווי מלאי במטבח של פלורה",
      benefits: [
        ["רואים מה נשאר", "מחפשים את העגבניות ברשימת המלאי ורואים כמה קילוגרמים רשומים במטבח."],
        ["בודקים את מחיר הקנייה", "המחיר ליחידה מאפשר להשוות בין חשבונית הספק לעלות הרשומה במערכת."],
        ["מבינים איפה הכסף", "שווי המלאי לכל פריט עוזר להחליט מה כדאי לספור שוב לפני הרכישה הבאה."],
      ],
    },
    fr: {
      title: "Gestion des stocks et achats pour restaurants",
      headline: "Que commander pour demain ?",
      description: "Avant d’appeler le fournisseur, consultez les quantités en cuisine, le prix unitaire et la valeur en stock de chaque ingrédient.",
      caption: "Quantités, prix unitaires et valeur du stock chez Flora",
      benefits: [
        ["Ce qu’il reste", "Retrouvez les tomates dans le stock et vérifiez le nombre de kilos enregistrés avant de passer commande."],
        ["Le prix d’achat", "Comparez le prix unitaire de la facture fournisseur à celui que la cuisine a enregistré."],
        ["La valeur en réserve", "Repérez les ingrédients qui pèsent le plus dans votre stock pour cibler les prochains comptages."],
      ],
    },
    en: {
      title: "Restaurant inventory and purchasing",
      headline: "What should you order for tomorrow?",
      description: "Before you call your supplier, check the recorded quantity, unit price and stock value of each ingredient in your kitchen.",
      caption: "Quantities, unit prices and stock value at Flora Café",
      benefits: [
        ["See what’s left", "Look up tomatoes and see how many kilos are on the books before ordering another case."],
        ["Check the purchase price", "Compare the unit price on the supplier’s invoice to the one your team recorded."],
        ["Know the value on hand", "Identify ingredients that account for more of your stock value to prioritize your next count."],
      ],
    },
  },
  team: {
    photo: scene("kitchen-israel"), capture: admin("team"),
    related: ["shifts", "kitchen-display"], offer: "restaurant",
    he: {
      title: "ניהול עובדים והרשאות בקופה למסעדה",
      headline: "לכל אחד בצוות הגישה שמתאימה לו.",
      description: "מגדירים תפקידים והרשאות לצוות המסעדה. אפשר לעבוד באותה עמדת קופה עם חשבונות אישיים ולשמור פעולות ניהול למי שצריך אותן.",
      caption: "אנשי הצוות בקפה פלורה לפי תפקיד וסטטוס",
      benefits: [
        ["צוות אחד, כמה תפקידים", "רואים מי עובד בשירות, מי במטבח ומי אחראי על הניהול."],
        ["גישה לפי אחריות", "הצוות מקבל את הכלים לשירות, והמנהלים בוחרים אילו פעולות דורשות הרשאה נוספת."],
        ["מוכנים לחילופי משמרת", "כל עובד נכנס בחשבון שלו גם כשהקופה משותפת. כשהתפקיד משתנה אפשר לעדכן את ההרשאות."],
      ],
    },
    fr: {
      title: "Gestion des équipes et droits d’accès en restauration",
      headline: "À chacun ses accès.",
      description: "Définissez les rôles et les droits de l’équipe. Plusieurs personnes peuvent partager une caisse avec leur compte personnel, tout en réservant certaines actions aux responsables.",
      caption: "L’équipe du Café Flora par poste et statut",
      benefits: [
        ["Une vue de l’équipe", "Identifiez en un coup d’œil les personnes en salle, en cuisine et à la direction."],
        ["Des droits par rôle", "Donnez aux serveurs les outils du service et choisissez les opérations réservées aux responsables."],
        ["Une caisse partagée", "Chaque personne se connecte avec son compte. Les droits peuvent évoluer quand un serveur devient chef de rang."],
      ],
    },
    en: {
      title: "Restaurant staff management and POS permissions",
      headline: "The right access for every role.",
      description: "Set roles and permissions for your restaurant team. Staff can share a register with individual accounts while managers retain control of sensitive actions.",
      caption: "The Flora Café team by job and status",
      benefits: [
        ["See the whole team", "See who works front of house, who works in the kitchen and who manages the restaurant."],
        ["Match access to responsibilities", "Give servers their service tools and choose which actions belong to managers."],
        ["Share a register", "Everyone signs in with their own account. Update permissions when a server becomes a shift lead."],
      ],
    },
  },
  shifts: {
    photo: scene("bistrot-france"), capture: admin("shifts"),
    related: ["team", "qr-ordering"], offer: "restaurant",
    he: {
      title: "דוחות משמרת ומכירות לצוות המסעדה",
      headline: "איך עברה המשמרת?",
      description: "רואים את שעות העבודה לצד מספר ההזמנות, השולחנות והמכירות שיוחסו לכל עובד. כך אפשר להבין את העומס בשירות ולהכין את הצוות למשמרת הבאה.",
      caption: "שעות עבודה, שולחנות ומכירות לפי עובד",
      benefits: [
        ["מי עדיין במשמרת", "שעות הכניסה והיציאה מראות מי סיים לעבוד ואיזו משמרת עדיין פתוחה."],
        ["כמה שולחנות קיבל כל עובד", "משווים בין מספר ההזמנות למספר השולחנות כדי להבין איך התחלקה העבודה."],
        ["מכירות בהקשר הנכון", "קוראים את המכירות לצד משך המשמרת כדי להשוות בין שירות קצר ליום עבודה מלא."],
      ],
    },
    fr: {
      title: "Rapports de service et ventes par employé au restaurant",
      headline: "Comment s’est passé le service ?",
      description: "Retrouvez les heures travaillées, les commandes, les tables et les ventes attribuées à chacun. De quoi faire le point avec l’équipe avant le prochain service.",
      caption: "Les horaires, les tables et les ventes par employé",
      benefits: [
        ["Qui est encore en salle ?", "Les heures de début et de fin distinguent les services terminés de ceux qui se poursuivent."],
        ["Comment se répartit le travail ?", "Rapprochez le nombre de commandes des tables servies pour comprendre la charge de chacun."],
        ["Que disent les ventes ?", "Lisez le montant attribué à chaque personne en tenant compte de la durée de son service."],
      ],
    },
    en: {
      title: "Restaurant shift reports and staff sales",
      headline: "How did service go?",
      description: "Review hours worked alongside orders, tables and sales attributed to each team member. Bring the numbers to your next shift briefing.",
      caption: "Hours, tables and sales by team member",
      benefits: [
        ["Who’s still on the floor?", "Clock-in and clock-out times show which shifts are complete and which are still open."],
        ["How was the work shared?", "Read order counts alongside tables served to see how the workload was distributed."],
        ["What do sales tell you?", "See attributed sales in the context of a short lunch shift or a full day on the floor."],
      ],
    },
  },
};
