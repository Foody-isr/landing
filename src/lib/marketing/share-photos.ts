import type { Lang } from "../seo";
import social from "./social.json";

// The photo subject fits the centre of a square thumbnail. The description
// is the message excerpt, separate from search descriptions and on-page text.
type Caption = [subject: string, description: string];
type Story = { scene: string } & Record<Lang, Caption>;
const stories: Record<string, Story> = {
  "/sectors/food-beverage": {
    scene: "cafe-israel",
    he: ["מסעדות ובתי קפה", "שירות בשולחן, מכירה בדלפק או משלוחים. בחרו את הכלים שמתאימים לעסק שלכם."],
    fr: ["Restaurants et cafés", "Service à table, vente au comptoir ou livraison. Choisissez les outils adaptés à votre établissement."],
    en: ["Restaurants and cafés", "Explore tools for table service, counter orders and delivery in Israel."],
  },
  "/sectors/food-beverage/restaurants": {
    scene: "service-tel-aviv",
    he: ["קופה למסעדה", "מפת שולחנות, הזמנות מהמלצרים ותשלום בסוף הארוחה. גלו איך עובד השירות עם Foody Restaurant."],
    fr: ["Caisse pour restaurant", "Du plan de salle à l’addition, découvrez comment votre équipe prend et suit les commandes à table."],
    en: ["Restaurant POS", "See how your team can manage tables, take orders and settle the bill with Foody Restaurant."],
  },
  "/sectors/food-beverage/coffee-shop": {
    scene: "comptoir-cafe",
    he: ["קופה לבית קפה", "בחרו את סוג החלב בהזמנה ונהלו מכירות בדלפק ושירות בשולחנות מאותה קופה."],
    fr: ["Caisse pour café", "Précisez le choix du lait et gérez les commandes au comptoir comme en salle."],
    en: ["Café POS", "Take milk preferences and manage counter and table orders from one register."],
  },
  "/sectors/food-beverage/pizzeria": {
    scene: "service-pizzeria",
    he: ["קופה לפיצרייה", "מנהלים תוספות, מכירה לפי משולש והזמנות לאיסוף ולמשלוח."],
    fr: ["Caisse pour pizzeria", "Gérez les suppléments, la vente à la part et les pizzas à retirer ou à livrer."],
    en: ["Pizzeria POS", "Track toppings, orders by the slice and whole pizzas for pickup or delivery."],
  },
  "/sectors/food-beverage/bakery": {
    scene: "service-boulangerie",
    he: ["קופה למאפייה", "מכירה בדלפק והזמנות מראש לחלות ולמאפים, עם כמויות להכנה ליום האיסוף."],
    fr: ["Caisse pour boulangerie", "Vendez au comptoir et prévoyez les quantités à préparer pour les retraits du jour."],
    en: ["Bakery POS", "Sell at the counter and plan how much to bake for scheduled pickups."],
  },
  "/sectors/food-beverage/quick-service": {
    scene: "service-comptoir",
    he: ["קופה למזון מהיר", "מקבלים הזמנות בדלפק, מוסיפים תוספות ועוקבים אחרי ההכנה במטבח."],
    fr: ["Restauration rapide", "Saisissez les commandes et les suppléments au comptoir, puis suivez la préparation en cuisine."],
    en: ["Quick service POS", "Take counter orders, add extras and follow each order through the kitchen."],
  },
  "/sectors/chains": {
    scene: "bistrot-france",
    he: ["ניהול סניפים", "עקבו אחרי הייצור, עלויות המנות, המלאי והספקים בכמה סניפים."],
    fr: ["Gestion multisite", "Suivez la production, le coût des plats, les stocks et les fournisseurs de chaque établissement."],
    en: ["Multiple locations", "Track production, recipe costs, stock and suppliers across your locations."],
  },
  "/sectors/retail": {
    scene: "retail-israel",
    he: ["קופה לחנות", "בוחרים פריטים, מקבלים תשלום בדלפק ובודקים את מכירות היום."],
    fr: ["Caisse pour boutique", "Sélectionnez les articles, encaissez au comptoir et retrouvez les ventes du jour."],
    en: ["Retail POS", "Ring up items at the counter and review the day’s sales."],
  },
  "/solutions/pos": {
    scene: "register",
    he: ["קופה לאייפד ולאנדרואיד", "נהלו מכירות, תפריטים ושולחנות בטאבלט עם Foody Restaurant."],
    fr: ["Caisse sur tablette", "Gérez votre carte, vos tables et les ventes sur iPad ou Android avec Foody Restaurant."],
    en: ["iPad and Android POS", "Manage your menu, tables and sales on a tablet with Foody Restaurant."],
  },
  "/solutions/online-ordering": {
    scene: "online",
    he: ["הזמנות אונליין", "לקוחות מזמינים ישירות מהאתר שלכם. אתם מנהלים איסוף עצמי, משלוחים והזמנות מראש."],
    fr: ["Commande en ligne", "Vos clients commandent sur votre site. Gérez les retraits, les livraisons et les précommandes."],
    en: ["Online ordering", "Take orders directly on your website and manage pickups, deliveries and preorders."],
  },
  "/solutions/kitchen": {
    scene: "kitchen-israel",
    he: ["ניהול מטבח", "חשבו עלות לכל מנה, עקבו אחר המלאי ותכננו את ההכנות עם Foody Kitchen."],
    fr: ["Gestion de cuisine", "Calculez le coût de chaque plat, suivez les stocks et organisez les préparations avec Foody Kitchen."],
    en: ["Kitchen management", "Cost every dish, track ingredients and plan prep with Foody Kitchen."],
  },
  "/solutions/kitchen-display": {
    scene: "display",
    he: ["מסך מטבח KDS", "כל עמדה רואה אילו מנות בהכנה ומה עוד נשאר להוציא לשולחן."],
    fr: ["Écran cuisine KDS", "À chaque poste, retrouvez les bons en cours et les plats qui restent à envoyer."],
    en: ["Kitchen display", "Each station can see its tickets, dishes in progress and what still needs to go out."],
  },
  "/solutions/kitchen-companion": {
    scene: "cuisine-service",
    he: ["עוזר למטבח", "בדקו מה להכין קודם ואילו חומרי גלם חסרים לפני תחילת השירות."],
    fr: ["Assistant cuisine", "Repérez les préparations prioritaires et les ingrédients à vérifier avant le service."],
    en: ["Kitchen assistant", "See which prep tasks come first and which ingredients to check before service."],
  },
  "/solutions/recipe-costing": {
    scene: "service-pizzeria",
    he: ["מתכונים ופוד קוסט", "חשבו את עלות חומרי הגלם למנה ובדקו איזה חלק ממחיר המכירה היא תופסת."],
    fr: ["Coût par recette", "Reliez chaque recette au prix de ses ingrédients pour connaître le coût matière par portion."],
    en: ["Recipe costing", "Link recipes to ingredient prices to see what each portion costs."],
  },
  "/solutions/inventory": {
    scene: "epicerie-marche",
    he: ["מלאי ורכש", "לפני שמזמינים מהספק, בדקו כמה נשאר מכל חומר גלם ומה שווי המלאי."],
    fr: ["Stocks et achats", "Vérifiez les quantités et la valeur de vos ingrédients avant de commander au fournisseur."],
    en: ["Stock and purchasing", "Check ingredient quantities and stock value before placing a supplier order."],
  },
  "/solutions/qr-ordering": {
    scene: "qr",
    he: ["הזמנה בשולחן עם QR", "הסועדים סורקים את הקוד ומזמינים מהטלפון. מספר השולחן מופיע בהזמנה."],
    fr: ["Commande par QR code", "Les clients scannent le code et commandent sur leur téléphone. Le numéro de table suit la commande."],
    en: ["QR code ordering", "Guests scan the code and order on their phones. The table number stays with the order."],
  },
  "/solutions/payments": {
    scene: "paiement-terrasse",
    he: ["סליקה למסעדות", "גלו איך מחברים את הקופה לספק הסליקה ואיך מקבלים תשלום במסעדה."],
    fr: ["Paiements en restaurant", "Découvrez comment relier votre caisse à votre prestataire de paiement en Israël."],
    en: ["Restaurant payments", "See how to connect your register to your payment provider in Israel."],
  },
  "/solutions/verifone": {
    scene: "portable",
    he: ["מסופי Verifone", "השוו בין Victa Mini לדלפק לבין Victa Portable לשירות נייד."],
    fr: ["Terminaux Verifone", "Comparez le Victa Mini au comptoir et le Victa Portable pour le service en salle."],
    en: ["Verifone terminals", "Compare the Victa Mini for the counter with the Victa Portable for table service."],
  },
  "/solutions/equipment": {
    scene: "ticket-au-passe",
    he: ["מדפסות לקופה ולמטבח", "בחרו מדפסת קבלות לדלפק ומדפסת להזמנות במטבח ממגוון הדגמים של Epson ו־Star Micronics."],
    fr: ["Imprimantes de caisse", "Choisissez vos imprimantes Epson et Star Micronics pour les reçus au comptoir et les bons en cuisine."],
    en: ["POS printers", "Choose Epson and Star Micronics printers for receipts at the counter and kitchen tickets."],
  },
  "/solutions/invoices": {
    scene: "ticket-au-passe",
    he: ["חשבוניות וקבלות", "עם חיבור ל־SUMIT אפשר למצוא את המסמך הזמין בהזמנה ולשתף אותו עם הלקוח."],
    fr: ["Factures et reçus", "Avec SUMIT connecté, retrouvez le justificatif disponible sur la commande et partagez-le avec le client."],
    en: ["Invoices and receipts", "With SUMIT connected, find the available document on the order and share it with your customer."],
  },
  "/solutions/payment-links": {
    scene: "service-boulangerie",
    he: ["קישורי תשלום", "בדקו כמה כבר שולם על הזמנת קייטרינג וצרו קישור לתשלום היתרה דרך ספק תומך."],
    fr: ["Liens de paiement", "Suivez les acomptes traiteur et créez un lien pour régler le solde avec un prestataire compatible."],
    en: ["Payment links", "Track catering deposits and create a link for the remaining balance with a supported provider."],
  },
  "/solutions/customers": {
    scene: "cafe-israel",
    he: ["ניהול לקוחות", "ראו מתי הלקוח ביקר לאחרונה, כמה פעמים הזמין ומה מצב החברות שלו במועדון."],
    fr: ["Fichier clients", "Retrouvez les commandes, le dernier passage et le statut de fidélité de chaque client."],
    en: ["Customer directory", "See order history, last visits and loyalty status for each customer."],
  },
  "/solutions/loyalty": {
    scene: "comptoir-cafe",
    he: ["מועדון לקוחות", "בחרו אילו קניות מזכות בהטבה ועד מתי אפשר לממש אותה."],
    fr: ["Programme de fidélité", "Choisissez les achats qui comptent, la récompense et sa durée de validité."],
    en: ["Loyalty program", "Choose qualifying purchases, rewards and when they expire."],
  },
  "/solutions/promotions": {
    scene: "online",
    he: ["מבצעים וקודי הנחה", "צרו קוד לכל מבצע והשוו את מספר המימושים בין ההצעות."],
    fr: ["Codes de réduction", "Créez un code par offre et comparez le nombre d’utilisations."],
    en: ["Promo codes", "Create a code for each promotion and compare how often customers use it."],
  },
  "/solutions/team": {
    scene: "cuisine-service",
    he: ["ניהול צוות והרשאות", "קובעים מה כל עובד יכול לעשות בקופה לפי התפקיד שלו."],
    fr: ["Équipe et accès", "Définissez les actions autorisées en caisse pour chaque membre de l’équipe."],
    en: ["Staff permissions", "Choose what each team member can do at the register based on their role."],
  },
  "/solutions/shifts": {
    scene: "service-tel-aviv",
    he: ["דוחות משמרת", "בדקו שעות עבודה, הזמנות ומכירות לפי עובד בסיום המשמרת."],
    fr: ["Rapports de service", "Retrouvez les heures, les commandes et les ventes par employé à la fin du service."],
    en: ["Shift reports", "Review hours, orders and sales by employee at the end of each shift."],
  },
  "/pricing": {
    scene: "register",
    he: ["מחירים ומסלולים", "כמה עולה קופה למסעדה? השוו מחירים חודשיים ושנתיים לקופה, להזמנות אונליין ולניהול המטבח."],
    fr: ["Tarifs et modules", "Comparez les prix mensuels et annuels de la caisse, de la commande en ligne et de la gestion de cuisine."],
    en: ["Plans and pricing", "Compare monthly and annual prices for the POS, online ordering and kitchen management."],
  },
  "/contact": {
    scene: "cafe-israel",
    he: ["תיאום הדגמה", "ספרו לנו על המסעדה שלכם ונחזור אליכם להדגמה ולהצעת מחיר."],
    fr: ["Demander une démo", "Présentez-nous votre restaurant. Nous vous rappellerons pour une démonstration et un devis."],
    en: ["Book a demo", "Tell us about your restaurant. We’ll call you back for a demo and a quote."],
  },
  "/about": {
    scene: "kitchen-israel",
    he: ["מי אנחנו", "הכירו את הצוות ואת הדרך שבה אנחנו מלווים מסעדות בישראל, מההקמה ועד ההדרכה."],
    fr: ["Qui sommes-nous ?", "Découvrez comment nous accompagnons les restaurants en Israël, de l’installation à la formation."],
    en: ["About us", "See how we support restaurants in Israel, from setup to staff training."],
  },
  "/demos/kitchen": {
    scene: "display",
    he: ["הדגמה במטבח", "ראו איך המכירות משפיעות על מלאי חומרי הגלם, איך בודקים משלוח ואיך מתכננים את יום העבודה."],
    fr: ["Démo en cuisine", "Découvrez comment suivre les ingrédients vendus, contrôler une livraison et planifier les préparations."],
    en: ["Kitchen demo", "See how sales affect ingredient stock, check a supplier delivery and plan your prep."],
  },
};

/** A commercial link has its own preview. Help and reference pages keep their document titles. */
export function sharePhoto(lang: Lang, path: string) {
  if (!path) {
    const { imageCaption, shareTitle, shareDescription, alt } = social[lang];
    return { scene: "homeOrder", subject: imageCaption, title: shareTitle, description: shareDescription, alt };
  }
  const story = stories[path];
  if (!story || !Object.hasOwn(stories, path)) return undefined;
  const [subject, description] = story[lang];
  const title = subject.includes("Foody") ? subject : `${subject} | Foody POS`;
  return { scene: story.scene, subject, title, description, alt: `Foody POS · ${subject}` };
}
