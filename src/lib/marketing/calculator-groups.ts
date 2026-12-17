import type { Lang } from "@/lib/seo";
import { worksheetPath } from "./discovery";
import { FOOD_COST_PATH, SUPPLIER_VARIANCE_PATH } from "./resources";

export const calculatorLabels = {
  he: {
    dish: "פוד קוסט ורווחיות מנה", recipe: "חישוב פוד קוסט", margin: "רווחיות למנה",
    dishText: "חשבו את עלות חומרי הגלם למנה לפי המתכון. יודעים כבר כמה עולה מנה? עברו ישר לחישוב הרווחיות אחרי אריזה והוצאות משתנות.",
    delivery: "משלוחים ועמלות", profit: "רווחיות משלוח", commission: "השוואת עמלות",
    deliveryText: "בדקו כמה נשאר מכל משלוח והשוו את העלות החודשית של פלטפורמת משלוחים לעלות של אתר הזמנות ישיר.",
    invoice: "בדיקת חשבונית ספק", supplier: "חישוב הפרשי ספקים",
    invoiceText: "השוו את המחיר והכמות בחשבונית למחיר שסיכמתם עם הספק ולכמות שקיבלתם בפועל.",
    budget: "עלות קופה למסעדה", annual: "חישוב עלות לשנה",
    budgetText: "חשבו כמה תשלמו בשנה הראשונה על תוכנה, ציוד ושירותים. התחילו עם Foody Restaurant או הזינו הצעת מחיר אחרת.",
    other: "מחשבונים נוספים", modes: "בחירת חישוב", quote: "הצעת מחיר אחרת", cost: "עלות שנתית",
    foodyNote: "הדוגמה כוללת שתי עמדות קופה לסניף בחיוב חודשי. ההקמה וההדרכה כלולות. אפשר להוסיף ציוד ושירותים לפי הצורך.",
    quoteNote: "הזינו את הסכומים בהצעה שקיבלתם. עברו בין ההצעות כדי להשוות את העלות לשנה הראשונה.",
  },
  fr: {
    dish: "Coût et marge par plat", recipe: "Calculer le food cost", margin: "Marge par plat",
    dishText: "Calculez le coût d’une portion à partir de la recette. Si vous le connaissez déjà, passez à la marge après emballage et autres frais variables.",
    delivery: "Livraisons et commissions", profit: "Marge par livraison", commission: "Comparer les commissions",
    deliveryText: "Estimez ce qui reste sur une livraison ou comparez le coût mensuel d’une plateforme à celui de votre propre site de commande.",
    invoice: "Vérification des factures fournisseurs", supplier: "Vérifier une facture fournisseur",
    invoiceText: "Comparez les prix et quantités facturés avec le tarif convenu et les quantités réellement reçues.",
    budget: "Coût d’une caisse de restaurant", annual: "Calculer le budget annuel",
    budgetText: "Estimez le coût du logiciel, du matériel et des services la première année. Partez de Foody Restaurant ou saisissez un autre devis.",
    other: "Autres calculateurs", modes: "Choisir un calcul", quote: "Autre devis", cost: "Coût annuel",
    foodyNote: "L’exemple inclut deux postes par établissement en facturation mensuelle. La mise en service et la formation sont incluses. Ajoutez le matériel et les services nécessaires.",
    quoteNote: "Saisissez les montants de votre devis. Passez d’une offre à l’autre pour comparer le coût de la première année.",
  },
  en: {
    dish: "Food cost and dish margin", recipe: "Calculate food cost", margin: "Dish margin",
    dishText: "Calculate the cost per serving from your recipe. Already know the cost? Go straight to the margin after packaging and other variable costs.",
    delivery: "Delivery and commissions", profit: "Margin per delivery", commission: "Compare commissions",
    deliveryText: "Estimate what you keep on each delivery or compare the monthly cost of a platform with your own ordering site.",
    invoice: "Supplier invoice check", supplier: "Check a supplier invoice",
    invoiceText: "Compare billed prices and quantities with the prices you agreed on and the quantities you actually received.",
    budget: "Restaurant POS costs", annual: "Calculate annual cost",
    budgetText: "Estimate your first year of software, equipment and services. Start with Foody Restaurant or enter another quote.",
    other: "More calculators", modes: "Choose a calculation", quote: "Other quote", cost: "Annual cost",
    foodyNote: "The example covers two registers per location with monthly billing. Setup and training are included. Add equipment and services as needed.",
    quoteNote: "Enter the amounts from your quote. Switch between offers to compare first-year costs.",
  },
};

/** Group by restaurant task while keeping every worksheet address independently accessible. */
export function calculatorGroups(lang: Lang) {
  const c = calculatorLabels[lang];
  return [
    { key: "dish", title: c.dish, text: c.dishText, links: [
      { href: FOOD_COST_PATH, name: c.recipe },
      { href: worksheetPath("dish-margin"), name: c.margin },
    ] },
    { key: "delivery", title: c.delivery, text: c.deliveryText, links: [
      { href: worksheetPath("delivery-profit"), name: c.profit },
      { href: worksheetPath("order-commission"), name: c.commission },
    ] },
    { key: "invoice", title: c.invoice, text: c.invoiceText, links: [
      { href: SUPPLIER_VARIANCE_PATH, name: c.supplier },
    ] },
    { key: "budget", title: c.budget, text: c.budgetText, links: [
      { href: worksheetPath("pos-cost"), name: c.annual },
    ] },
  ];
}
