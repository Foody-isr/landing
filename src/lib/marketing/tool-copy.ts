import type { Lang } from "@/lib/seo";
import type { Worksheet } from "./discovery";

type Copy = {
  title: string;
  description: string;
  outputs: [string, string, string];
  how: string;
  example: string;
  note: string;
};
export const toolCopy: Record<Lang, Record<Worksheet, Copy>> = {
  he: {
    "dish-margin": {
      title: "מחשבון רווחיות מנה במסעדה",
      description:
        "מה נשאר ממחיר המכירה אחרי חומרי גלם, אריזה ועלויות משתנות נוספות? חשבו את התרומה בשקלים ובאחוזים.",
      outputs: ["תרומה למנה", "שיעור התרומה", "סך העלויות המשתנות למנה"],
      how: "ממחיר המכירה מפחיתים את העלויות המשתנות למנה. את ההפרש מחלקים במחיר המכירה ומכפילים ב־100 כדי לקבל את שיעור התרומה.",
      example:
        "כריך נמכר ב־48 ₪. אחרי 14 ₪ לחומרי גלם, 2 ₪ לאריזה ו־3 ₪ להוצאות נוספות, נשארים 29 ₪ לכיסוי הוצאות קבועות ורווח. שיעור התרומה הוא 60.42%.",
      note: "שכר דירה והוצאות קבועות אחרות עדיין לא נוכו. אם כבר חישבתם עלות מתכון במחשבון הפוד קוסט, הזינו אותה פעם אחת בלבד.",
    },
    "delivery-profit": {
      title: "מחשבון רווחיות משלוחים למסעדות",
      description:
        "כמה נשאר מהזמנה אחת אחרי חומרי גלם, אריזה, שליח, עמלה וסליקה? השוו גם את התרומה החודשית.",
      outputs: [
        "תרומה למשלוח",
        "תרומה חודשית לפני הוצאות קבועות",
        "עמלה למשלוח",
      ],
      how: "מכפילים את סכום ההזמנה בשיעור העמלה. מההכנסה מפחיתים את העמלה ואת שאר העלויות להזמנה, ומכפילים את היתרה במספר המשלוחים בחודש.",
      example:
        "על הזמנה של 100 ₪ משלמים 32 ₪ לחומרי גלם, 4 ₪ לאריזה, 14 ₪ לשליח, 20 ₪ עמלה ו־2 ₪ לסליקה. נשארים 28 ₪ להזמנה, או 5,600 ₪ ל־200 הזמנות.",
      note: "הזינו את הסכום שעליו מחושבת העמלה. אם המשלוח או הסליקה כלולים בעמלה, הזינו 0 בשדה המתאים. החישוב לא כולל דמי מנוי חודשיים או הוצאות קבועות.",
    },
    "order-commission": {
      title: "מחשבון עמלות הזמנות אונליין למסעדות",
      description:
        "השוו את העלות החודשית של עמלה באחוזים לעלות של אתר הזמנות ישיר באותו היקף מכירות.",
      outputs: [
        "הפרש חודשי לטובת האתר הישיר",
        "עמלות בפלטפורמה",
        "עלות הערוץ הישיר",
      ],
      how: "מכפילים את מספר ההזמנות בסכום ההזמנה הממוצע ובשיעור העמלה. מהתוצאה מפחיתים את המנוי החודשי ואת סך העלויות הנוספות להזמנות ישירות. תוצאה שלילית פירושה שהאתר יקר יותר.",
      example:
        "ב־200 הזמנות של 100 ₪ עם עמלה לדוגמה של 20%, העמלות מסתכמות ב־4,000 ₪. מנוי של 400 ₪ ועוד 5 ₪ להזמנה עולים יחד 1,400 ₪. ההפרש הוא 2,600 ₪.",
      note: "הדוגמה אינה הצעת מחיר. הזינו את העמלה שלכם ואת העלויות שיש רק באתר הישיר, למשל שליח או סליקה. חשוב להביא בחשבון גם פרסום ושינויים בכמות ההזמנות.",
    },
    "pos-cost": {
      title: "מחשבון עלות שנתית של קופה למסעדה",
      description:
        "כמה עולה קופה למסעדה בישראל בשנה הראשונה? השוו את התשלום בחודש הראשון להוצאה החודשית השוטפת.",
      outputs: [
        "עלות בשנה הראשונה",
        "החודש הראשון כולל רכישות",
        "עלות חודשית שוטפת",
      ],
      how: "מחברים את דמי התוכנה, הרישיונות והתמיכה החודשית, מכפילים ב־12 ומוסיפים את עלות הציוד. בהשוואה לספק אחר אפשר להזין דמי הקמה אם יש כאלה. החישוב מניח חיוב חודשי.",
      example:
        "בחיוב חודשי של 490 ₪ לסניף, עלות התוכנה ל־12 חודשים היא 5,880 ₪ לפני מע״מ. הדוגמה מניחה שיש לכם ציוד תואם ואינה כוללת שירותי סליקה.",
      note: "החליפו את נתוני הדוגמה בהצעה שקיבלתם. אם יש ציוד תואם או שהתמיכה כלולה, הזינו 0 במקום המתאים. הנחות בתשלום מראש ועמלות סליקה לפי מחזור אינן נכללות.",
    },
  },
  fr: {
    "dish-margin": {
      title: "Calculateur de marge par plat",
      description:
        "Combien reste-t-il sur le prix de vente après les ingrédients, l’emballage et les autres frais variables ? Calculez la marge en shekels et en pourcentage.",
      outputs: [
        "Marge sur coûts variables par plat",
        "Part du prix de vente",
        "Coûts variables par plat",
      ],
      how: "Soustrayez les coûts variables du prix de vente. Divisez la différence par ce prix et multipliez par 100 pour obtenir sa part en pourcentage.",
      example:
        "Un sandwich vendu 48 ₪ coûte 14 ₪ d’ingrédients, 2 ₪ d’emballage et 3 ₪ d’autres frais. Il reste 29 ₪ pour couvrir les frais fixes et dégager un bénéfice, soit 60,42 % du prix.",
      note: "Le loyer et les autres coûts fixes restent à déduire. Si vous avez calculé le coût matière de la recette, saisissez-le une seule fois.",
    },
    "delivery-profit": {
      title: "Calculateur de rentabilité des livraisons",
      description:
        "Que reste-t-il après les ingrédients, les emballages, le livreur, la commission et le paiement ? Estimez aussi la marge du mois.",
      outputs: [
        "Marge variable par livraison",
        "Marge du mois avant charges fixes",
        "Commission par livraison",
      ],
      how: "Multipliez le panier par le taux de commission. Déduisez cette commission et les autres coûts unitaires du panier, puis multipliez le solde par le nombre de livraisons du mois.",
      example:
        "Pour un panier de 100 ₪, comptez 32 ₪ d’ingrédients, 4 ₪ d’emballage, 14 ₪ de course, 20 ₪ de commission et 2 ₪ de paiement. Il reste 28 ₪, soit 5 600 ₪ pour 200 commandes.",
      note: "Utilisez le montant sur lequel porte la commission. Si elle couvre la livraison ou le paiement, saisissez 0 pour ce poste. Les abonnements et charges fixes restent à déduire.",
    },
    "order-commission": {
      title: "Calculateur de commissions sur les commandes en ligne",
      description:
        "Comparez les commissions d’une plateforme avec le coût d’un site de commande directe à volume de ventes identique.",
      outputs: [
        "Écart mensuel en faveur du site direct",
        "Commissions de la plateforme",
        "Coût du site direct",
      ],
      how: "Multipliez les commandes par le panier moyen et le taux de commission. Retranchez le forfait du site et la somme des frais propres au canal direct. Un résultat négatif signifie que le site coûte plus cher.",
      example:
        "Pour 200 paniers de 100 ₪, un taux fictif de 20 % représente 4 000 ₪. Un site à 400 ₪ par mois avec 5 ₪ par commande coûte 1 400 ₪. L’écart atteint 2 600 ₪.",
      note: "Cet exemple ne constitue pas un devis. Renseignez votre commission et les frais supplémentaires du site comme la livraison ou le paiement. Pensez aussi au budget publicitaire et aux variations du nombre de commandes.",
    },
    "pos-cost": {
      title: "Calculateur du coût annuel d’une caisse de restaurant",
      description:
        "Combien coûte une caisse en Israël la première année ? Comparez la facture initiale et le montant mensuel récurrent.",
      outputs: [
        "Coût de la première année",
        "Premier mois avec achats",
        "Coût mensuel récurrent",
      ],
      how: "Additionnez le logiciel, les licences et le support mensuels. Multipliez par douze puis ajoutez le matériel. Pour comparer une autre offre, ajoutez ses éventuels frais de mise en service. Le calcul suppose une facturation mensuelle.",
      example:
        "Avec un abonnement mensuel à 490 ₪ par établissement, le logiciel revient à 5 880 ₪ HT sur douze mois. Cet exemple suppose que vous avez déjà le matériel compatible et exclut les services de paiement.",
      note: "Remplacez les valeurs par celles de votre devis. Saisissez 0 pour le matériel réutilisé ou le support déjà inclus. Les remises de prépaiement et les commissions sur le chiffre d’affaires sont exclues.",
    },
  },
  en: {
    "dish-margin": {
      title: "Restaurant menu item margin calculator",
      description:
        "How much of your selling price remains after ingredients, packaging and other variable costs? Estimate your contribution in shekels and as a percentage.",
      outputs: [
        "Contribution per dish",
        "Share of selling price",
        "Variable cost per dish",
      ],
      how: "Subtract the variable costs from the selling price. Divide the difference by the selling price and multiply by 100 for the contribution percentage.",
      example:
        "A sandwich sells for ₪48. After ₪14 for ingredients, ₪2 for packaging and ₪3 in other costs, ₪29 remains for fixed costs and profit. That is 60.42% of the price.",
      note: "Rent and other overhead still need to be covered. If you already calculated recipe costs, enter the ingredient total only once.",
    },
    "delivery-profit": {
      title: "Restaurant delivery profit calculator",
      description:
        "How much remains after ingredients, packaging, courier, commission and card processing? See the monthly contribution too.",
      outputs: [
        "Contribution per delivery",
        "Monthly contribution before fixed costs",
        "Commission per delivery",
      ],
      how: "Multiply the order value by the commission rate. Subtract that amount and other per-order costs from revenue, then multiply the balance by monthly deliveries.",
      example:
        "On a ₪100 order, allow ₪32 for ingredients, ₪4 for packaging, ₪14 for the courier, ₪20 in commission and ₪2 in processing. That leaves ₪28 per order, or ₪5,600 for 200 orders.",
      note: "Enter the amount on which commission is charged. If it includes delivery or processing, enter zero for that field. Monthly subscriptions and fixed costs are excluded.",
    },
    "order-commission": {
      title: "Online order commission calculator for restaurants",
      description:
        "Compare platform commissions with the cost of running a direct ordering site at the same sales volume.",
      outputs: [
        "Monthly difference in favor of direct orders",
        "Platform commissions",
        "Direct channel cost",
      ],
      how: "Multiply orders by average order value and the commission rate. Deduct the monthly subscription and total extra direct order costs. A negative difference means the direct site costs more.",
      example:
        "At a sample 20% commission, 200 orders of ₪100 cost ₪4,000 in fees. A ₪400 subscription plus ₪5 per order costs ₪1,400. The difference is ₪2,600.",
      note: "This example is illustrative. Enter your actual commission and additional costs specific to direct orders, such as delivery or processing. Consider advertising costs and changes in order volume separately.",
    },
    "pos-cost": {
      title: "Annual restaurant POS cost calculator",
      description:
        "What does a restaurant POS cost in Israel in year one? Compare the first payment and the recurring monthly amount.",
      outputs: [
        "First-year cost",
        "First month including purchases",
        "Recurring monthly cost",
      ],
      how: "Add the monthly software, licence and support fees. Multiply by 12 and add hardware. When comparing other providers, add any setup charge they quote. This assumes monthly billing.",
      example:
        "At ₪490 per location billed monthly, the software costs ₪5,880 over twelve months before VAT. This example assumes you already have compatible hardware and excludes payment services.",
      note: "Use the amounts in your quote. Enter zero for equipment you are reusing or support that is already included. Prepayment discounts and percentage processing fees are excluded.",
    },
  },
};
export const fieldLabels: Record<Lang, Record<string, string>> = {
  he: {
    selling: "מחיר מכירה",
    basket: "סכום הזמנה ממוצע",
    food: "עלות חומרי גלם",
    pack: "עלות אריזה",
    other: "עלויות משתנות נוספות",
    count: "מספר הזמנות בחודש",
    fee: "עמלת הפלטפורמה",
    processing: "עלות סליקה להזמנה",
    driver: "עלות שליח להזמנה",
    fixed: "מנוי חודשי לאתר ישיר",
    direct: "עלות נוספת להזמנה ישירה",
    software: "מנוי תוכנה חודשי",
    recurring: "רישיונות ושירותים חודשיים",
    setup: "דמי הקמה בהצעה האחרת",
    hardware: "ציוד ברכישה חד־פעמית",
    support: "תמיכה נוספת בחודש",
  },
  en: {
    selling: "Selling price",
    basket: "Average order value",
    food: "Ingredient cost",
    pack: "Packaging cost",
    other: "Other variable costs",
    count: "Monthly orders",
    fee: "Platform commission",
    processing: "Card processing per order",
    driver: "Courier per order",
    fixed: "Monthly website fee",
    direct: "Extra cost per direct order",
    software: "Monthly software subscription",
    recurring: "Monthly licences and services",
    setup: "Setup in the other quote",
    hardware: "Hardware purchase",
    support: "Monthly premium support",
  },
  fr: {
    selling: "Prix de vente",
    basket: "Panier moyen",
    food: "Coût des ingrédients",
    pack: "Emballage",
    other: "Autres coûts variables",
    count: "Commandes par mois",
    fee: "Commission de la plateforme",
    processing: "Paiement par commande",
    driver: "Livraison par commande",
    fixed: "Abonnement mensuel au site",
    direct: "Surcoût par commande directe",
    software: "Abonnement logiciel mensuel",
    recurring: "Licences et services mensuels",
    setup: "Mise en service de l’autre devis",
    hardware: "Achat de matériel",
    support: "Support premium mensuel",
  },
};
export const toolsUI = {
  he: {
    title: "מחשבונים חינם למסעדות בישראל",
    description:
      "מעלות של מנה ועד עלות שנתית של קופה. בוחרים מחשבון ומחליפים את נתוני הדוגמה בנתונים של העסק.",
    notice:
      "כל הסכומים בשקלים לפני מע״מ. הערכים ההתחלתיים להמחשה בלבד. החישוב נעשה במכשיר שלכם ללא הרשמה.",
    rounding: "העמלה מעוגלת לאגורה הקרובה בכל הזמנה.",
    reset: "חזרה לדוגמה",
    error: "בדקו את השדות המסומנים",
    count: "מספר שלם בין 1 ל־999999",
    money: "סכום בין 0 ל־9,999,999.99 עם עד שתי ספרות אחרי הנקודה",
    positive: "סכום בין 0.01 ל־9,999,999.99 עם עד שתי ספרות אחרי הנקודה",
    percent: "אחוז בין 0 ל־100 עם עד שתי ספרות אחרי הנקודה",
    formula: "איך מחשבים?",
    example: "דוגמה מהמסעדה",
    note: "מה כדאי לבדוק?",
    result: "תוצאות החישוב",
    js: "הפעילו JavaScript כדי לשנות את הערכים.",
  },
  fr: {
    title: "Calculateurs gratuits pour les restaurants en Israël",
    description:
      "Du coût d’un plat au budget annuel de la caisse. Choisissez un calculateur et remplacez les valeurs d’exemple par vos chiffres.",
    notice:
      "Montants en shekels hors TVA. Les valeurs initiales sont des exemples. Le calcul s’effectue sur votre appareil, sans inscription.",
    rounding: "La commission est arrondie à l’agora par commande.",
    reset: "Rétablir l’exemple",
    error: "Vérifiez les champs indiqués",
    count: "Entier entre 1 et 999 999",
    money: "De 0 à 9 999 999,99 avec deux décimales au maximum",
    positive: "De 0,01 à 9 999 999,99 avec deux décimales au maximum",
    percent: "Pourcentage de 0 à 100, deux décimales au maximum",
    formula: "Comment faire le calcul ?",
    example: "Exemple en restaurant",
    note: "Points à vérifier",
    result: "Résultats",
    js: "Activez JavaScript pour modifier les valeurs.",
  },
  en: {
    title: "Free calculators for restaurants in Israel",
    description:
      "From costing a dish to budgeting for a POS system. Choose a calculator and replace the sample figures with your own.",
    notice:
      "Amounts in shekels excluding VAT. Starting values are examples. Calculations run on your device without registration.",
    rounding: "The commission is rounded to the nearest agora per order.",
    reset: "Restore example",
    error: "Check the highlighted fields",
    count: "Whole number from 1 to 999,999",
    money: "From 0 to 9,999,999.99 with up to two decimals",
    positive: "From 0.01 to 9,999,999.99 with up to two decimals",
    percent: "Percentage from 0 to 100 with up to two decimals",
    formula: "How does it work?",
    example: "Restaurant example",
    note: "What to check",
    result: "Results",
    js: "Enable JavaScript to change the figures.",
  },
};
