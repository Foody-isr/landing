import type { Lang } from "@/lib/seo";
import type { Faq } from "./content";
import type { Service, Worksheet } from "./discovery";

type ServiceCopy = {
  title: string;
  heading: string;
  label: string;
  description: string;
  alt: string;
  story: string;
  steps: [heading: string, text: string, path: string][];
  example: string;
  detail: string;
  faq: Faq[];
};

export const scenes: Record<
  Service,
  { hero: string; photo: string; tool: Worksheet }
> = {
  "coffee-shop": { hero: "cafe", photo: "comptoir-cafe", tool: "dish-margin" },
  pizzeria: {
    hero: "pizzeria",
    photo: "service-pizzeria",
    tool: "delivery-profit",
  },
  "quick-service": {
    hero: "quick",
    photo: "service-comptoir",
    tool: "order-commission",
  },
  bakery: { hero: "bakery", photo: "service-boulangerie", tool: "pos-cost" },
};
export const serviceCopy: Record<Lang, Record<Service, ServiceCopy>> = {
  he: {
    "coffee-shop": {
      title: "קופה לבית קפה בישראל עם הזמנות בדלפק ובשולחן",
      heading: "קופה לבית קפה, מהדלפק עד השולחן",
      label: "Foody POS לבתי קפה",
      description:
        "איך מנהלים את עומס הבוקר בבית קפה? עם Foody Restaurant מקלידים תוספות בדלפק ומשאירים חשבון פתוח לשולחן במרפסת. לאיסוף הזמנות מהאתר בוחרים ב־Foody Online.",
      alt: "מסירת כוס קפה בדלפק, קפוצ׳ינו ובריסטה ליד מכונת קפה",
      story: "איך מתמודדים עם התור של הבוקר?",
      steps: [
        [
          "הפוך גדול, עם חלב שיבולת שועל",
          "מגדירים מחיר לכל גודל ותוספת מחיר לבחירת חלב. הבריסטה רואה בהזמנה מה הלקוח בחר.",
          "/help/menu/variants-and-sizes",
        ],
        [
          "קפה עכשיו, חשבון אחר כך",
          "לקוח הזמין בדלפק? אפשר לחייב מיד. במרפסת פותחים שולחן, מוסיפים כריך בהמשך ומפצלים את החשבון לפי הצורך.",
          "/help/orders/split-bills",
        ],
        [
          "איסוף לפני העבודה",
          "עם Foody Online מציגים באתר שעות איסוף. אפשר להגביל את התפריט לפריטים שמתאימים לטייק אוויי ולתאם את ההכנה עם הצוות.",
          "/solutions/online-ordering",
        ],
      ],
      example: "כמה נשאר ממכירה של קפה ומאפה?",
      detail:
        "הכניסו את מחיר העסקה ואת העלויות של הקפה, החלב, המאפה והכוס. שנו את סוג החלב ובדקו אם תוספת המחיר מכסה את ההפרש.",
      faq: [
        {
          q: "האם צריך קופה נוספת כדי לקחת הזמנה בשולחן?",
          a: "אפשר להשתמש באותה עמדה בדלפק ובשולחן בזמנים שונים. לשירות במקביל מומלץ להפעיל מכשיר תואם נוסף. Foody Restaurant כולל שתי עמדות פעילות לסניף.",
        },
        {
          q: "איך מגדירים תוספת שוט או סירופ?",
          a: "מגדירים שוט וסירופ כתוספות למשקה ובוחרים מחיר לכל תוספת. לגודל הכוס מגדירים מחיר מלא נפרד, כך שהצוות לא צריך לחשב את ההפרש בדלפק.",
        },
      ],
    },
    pizzeria: {
      title: "קופה לפיצרייה עם תוספות, איסוף ומשלוחים בישראל",
      heading: "קופה לפיצרייה, מהתוספת ועד המשלוח",
      label: "Foody POS לפיצריות",
      description:
        "בפיצרייה אחת יש תור למשולשים, מגשים לאיסוף והזמנות בדרך ללקוחות. ב־Foody אפשר להגדיר גדלים ותוספות בקופה ולחבר אתר להזמנות ישירות.",
      alt: "הכנת בצק, פיצה מהתנור ומסירת מגשים ללקוחה",
      story: "מה מגיע לתנור בערב עמוס?",
      steps: [
        [
          "אישית או משפחתית?",
          "קובעים מחיר מלא לכל גודל. זיתים ופטריות הם תוספות למחיר שבחרתם. לפני הפתיחה בודקים בקופה את המחיר הסופי של משפחתית עם שתי תוספות.",
          "/help/menu/modifiers",
        ],
        [
          "שני מגשים ושתייה",
          "יוצרים ארוחה עם שלב לבחירת פיצות ושלב לבקבוק. אפשר להגביל את הגדלים שמשתתפים במבצע ולבדוק כמה בחירות נדרשות בכל שלב.",
          "/help/menu/combos",
        ],
        [
          "איסוף או משלוח הביתה",
          "באתר Foody Online הלקוחות בוחרים איסוף או משלוח לפי האפשרויות שפתחתם. הגדירו אזורי משלוח, מינימום להזמנה ודמי משלוח לפני הפרסום.",
          "/help/delivery/zones-and-schedules",
        ],
      ],
      example: "כמה נשאר ממשלוח של שני מגשים?",
      detail:
        "הכניסו את העלות של הבצק, הגבינה והקרטונים, את עלות השליח ואת העמלה בפועל. השוו את התוצאה להזמנה באיסוף עצמי.",
      faq: [
        {
          q: "האם אפשר למכור משולשים ומגשים באותה קופה?",
          a: "כן. אפשר להגדיר משולש כפריט נפרד ומגש כפריט עם כמה גדלים. כך הצוות יכול לבחור בין מכירה מהירה בדלפק לבין הזמנת מגש עם תוספות.",
        },
        {
          q: "איך בודקים אם משלוח לשכונה רחוקה משתלם?",
          a: "משווים את עלות השליח והאריזה להכנסה מההזמנה. אם המחיר משתנה בין שכונות, בודקים כל אזור בנפרד ומגדירים דמי משלוח וסכום מינימלי בהתאם.",
        },
      ],
    },
    "quick-service": {
      title: "קופה למזון מהיר ולדוכני אוכל בישראל",
      heading: "קופה למזון מהיר שמתאימה לקצב של הצהריים",
      label: "Foody POS למזון מהיר",
      description:
        "פיתה עם תוספת, ארוחה עם שתייה או שקית שמחכה לאיסוף. ב־Foody אפשר לרכז בקופה את בחירות הלקוח ולהפריד בין ישיבה במקום לטייק אוויי.",
      alt: "הזמנה בדוכן, מנת פלאפל בפיתה ושקית לאיסוף",
      story: "מהדלפק לעמדת ההכנה",
      steps: [
        [
          "כל הבחירות במקום אחד",
          "בונים ארוחה עם מנה עיקרית, תוספת ושתייה. מחייבים בחירה במקום שבו הצוות צריך תשובה ומגבילים תוספות לפי כללי הארוחה.",
          "/help/menu/combos",
        ],
        [
          "לאכול כאן או לקחת?",
          "בוחרים בקופה את סוג ההזמנה לפני ההכנה. הזמנה לישיבה במקום וארוחה לאיסוף יכולות להשתמש באותו תפריט ולהיארז אחרת.",
          "/help/orders/order-types",
        ],
        [
          "הזמנה מהאתר בזמן התור",
          "לקוחות יכולים להזמין ישירות ב־Foody Online. עם Foody Restaurant מנהלים את ההזמנות מהאתר ומהדלפק באותה מערכת, לפי הגדרות העסק.",
          "/solutions/online-ordering",
        ],
      ],
      example: "מה עולה לכם ערוץ ההזמנות?",
      detail:
        "השוו בין עמלה באחוזים לבין עלות חודשית של אתר משלכם. הביאו בחשבון גם הוצאות נוספות על סליקה, שליחים ושיווק.",
      faq: [
        {
          q: "האם דוכן בלי שולחנות יכול לעבוד עם Foody?",
          a: "כן. אפשר למכור בדלפק, לקבל הזמנות לאיסוף ולהגדיר אילו סוגי הזמנות זמינים. אין צורך לפתוח שולחן לכל עסקה בדלפק.",
        },
        {
          q: "מה צריך לבדוק לפני שמוסיפים מסך מטבח?",
          a: "בדקו מי מקבל את ההזמנה, אילו מנות מופיעות בכל עמדה ואיך מסמנים שהן מוכנות. בהדגמה נבדוק התאמה של מסכים, מדפסות ורישיונות להצעת המחיר.",
        },
      ],
    },
    bakery: {
      title: "קופה למאפייה ולקונדיטוריה עם הזמנות מראש",
      heading: "קופה למאפייה, מהתנור ועד לאיסוף",
      label: "Foody POS למאפיות",
      description:
        "מוכרים מאפים בודדים בקופה ומקבלים הזמנות מראש לחלות ולעוגות באתר. Foody עוזרת לצוות לתכנן מה לאפות ומתי למסור כל הזמנה.",
      alt: "אופה במאפייה, קרואסונים וחלה בשקית נייר",
      story: "מתכוננים לתור של יום שישי",
      steps: [
        [
          "מאפה אחד או מארז",
          "פתחו פריט למאפה בודד ופריט למארז עם אפשרויות בחירה. הגדירו כמה פריטים אפשר לבחור ובדקו את מחיר המארז בקופה.",
          "/help/menu/combos",
        ],
        [
          "מתי סוגרים הזמנות לחלות?",
          "ב־Foody Online מגדירים חלונות איסוף ומועד אחרון להזמנה. פרסמו חלונות שמתאימים לשעות האפייה וליכולת האריזה של הצוות.",
          "/help/orders/preorders-and-batches",
        ],
        [
          "מה נכנס לתנור קודם?",
          "בודקים את ההזמנות המתוכננות לפי התאריך והשעה. הצוות יכול לרכז כמויות להכנה ולשמור את פרטי הלקוח לשלב האריזה והמסירה.",
          "/help/orders/production-planning",
        ],
      ],
      example: "כמה תעלה הקופה בשנה הראשונה?",
      detail:
        "חשבו בנפרד את עלות הקופה והאתר, עמדות נוספות וציוד. ההקמה וההדרכה כלולות במנוי Foody. השוו בין פתיחת מאפייה חדשה למעבר עם ציוד שכבר יש לכם.",
      faq: [
        {
          q: "אפשר לקבל הזמנות לעוגות מראש בלי להחליף את הקופה?",
          a: "אפשר להפעיל את Foody Online בנפרד ולטפל בהזמנות האתר בממשק של Foody. חיבור אוטומטי לקופה אחרת מצריך בדיקת תאימות מראש.",
        },
        {
          q: "איך מחשבים עלות של מאפה בודד?",
          a: "מחברים את עלויות חומרי הגלם של כל המתכון ומחלקים במספר היחידות שאפשר למכור בפועל. הוסיפו אריזה ועלויות משתנות כשבודקים את הרווחיות.",
        },
      ],
    },
  },
  fr: {
    "coffee-shop": {
      title: "Caisse pour café en Israël, au comptoir et en salle",
      heading: "Une caisse pour le comptoir et la terrasse",
      label: "Foody POS pour les cafés",
      description:
        "Avec Foody Restaurant, précisez le lait choisi au comptoir et gardez une addition ouverte en terrasse. Pour les commandes à retirer au café, choisissez Foody Online.",
      alt: "Service au comptoir, cappuccino et barista à la machine",
      story: "Comment passer le coup de feu du matin ?",
      steps: [
        [
          "Un grand latte au lait d’avoine",
          "Fixez un prix par taille et un supplément pour le choix du lait. Le barista retrouve les préférences du client sur la commande.",
          "/help/menu/variants-and-sizes",
        ],
        [
          "Un café maintenant, l’addition plus tard",
          "Encaissez tout de suite au comptoir. En terrasse, ouvrez une table, ajoutez un sandwich en cours de service et partagez l’addition au besoin.",
          "/help/orders/split-bills",
        ],
        [
          "Un retrait avant le bureau",
          "Avec Foody Online, publiez les horaires de retrait et choisissez les articles de la carte à emporter. Organisez les préparations avec l’équipe.",
          "/solutions/online-ordering",
        ],
      ],
      example: "Quelle marge sur un café et une viennoiserie ?",
      detail:
        "Saisissez le prix de la formule et le coût du café, du lait, de la viennoiserie et du gobelet. Changez de lait pour vérifier si le supplément couvre la différence.",
      faq: [
        {
          q: "Faut-il une deuxième caisse pour servir à table ?",
          a: "Un même appareil peut passer du comptoir à la terrasse. Pour servir aux deux endroits en même temps, prévoyez un deuxième appareil compatible. Foody Restaurant comprend deux postes actifs par établissement.",
        },
        {
          q: "Comment facturer un espresso supplémentaire ou du sirop ?",
          a: "Ajoutez ces options à la boisson et fixez le supplément de chacune. Chaque taille conserve son prix de base, le personnel voit directement le total.",
        },
      ],
    },
    pizzeria: {
      title: "Caisse pour pizzeria en Israël, suppléments et livraisons",
      heading: "Une caisse pour chaque commande de pizza",
      label: "Foody POS pour les pizzerias",
      description:
        "Des parts au comptoir, des pizzas entières à retirer et des livraisons en route. Gérez les tailles et les garnitures en caisse et ajoutez un site de commande directe.",
      alt: "Pâte à pizza, pizza au four et remise des boîtes au comptoir",
      story: "Que reçoit le pizzaiolo en plein service ?",
      steps: [
        [
          "Individuelle ou familiale ?",
          "Définissez le prix de chaque taille et le supplément pour les olives ou les champignons. Avant le service, vérifiez le total d’une familiale avec deux garnitures.",
          "/help/menu/modifiers",
        ],
        [
          "Deux pizzas et une boisson",
          "Créez un choix de pizzas suivi d’un choix de boisson. Limitez les tailles acceptées dans la formule et précisez le nombre de sélections à chaque étape.",
          "/help/menu/combos",
        ],
        [
          "À emporter ou à livrer",
          "Sur Foody Online, proposez le retrait et la livraison. Réglez les zones, le minimum de commande et les frais avant de publier.",
          "/help/delivery/zones-and-schedules",
        ],
      ],
      example: "Combien rapporte la livraison de deux pizzas ?",
      detail:
        "Additionnez pâte, fromage, boîtes, course et commission. Comparez ce qui reste avec la même commande retirée sur place.",
      faq: [
        {
          q: "Puis-je vendre à la part et à la pizza entière ?",
          a: "Oui. Créez un article pour la part et un autre avec plusieurs tailles pour la pizza entière. Le personnel peut alors servir une part ou saisir une pizza avec garnitures.",
        },
        {
          q: "Comment évaluer la livraison dans un quartier éloigné ?",
          a: "Comparez le coût de la course et des boîtes au montant de la commande. Faites le calcul par quartier pour ajuster les frais et le minimum de commande.",
        },
      ],
    },
    "quick-service": {
      title: "Caisse pour restauration rapide et snacks en Israël",
      heading: "Une caisse au rythme du service de midi",
      label: "Foody POS pour la restauration rapide",
      description:
        "Une pita avec supplément, une formule avec boisson, un sac à retirer. Enregistrez les choix du client et distinguez sur place et à emporter.",
      alt: "Commande au comptoir, pita aux falafels et sac à emporter",
      story: "Du comptoir à la préparation",
      steps: [
        [
          "Les choix de la formule",
          "Composez un menu avec plat, accompagnement et boisson. Rendez les choix nécessaires obligatoires et limitez le nombre de suppléments.",
          "/help/menu/combos",
        ],
        [
          "Sur place ou à emporter ?",
          "Sélectionnez le type de commande avant la préparation. Deux repas issus de la même carte peuvent ainsi être dressés ou emballés différemment.",
          "/help/orders/order-types",
        ],
        [
          "Des commandes en ligne en plein service",
          "Les clients commandent directement avec Foody Online. Ajoutez Foody Restaurant pour gérer le site et le comptoir dans la même interface.",
          "/solutions/online-ordering",
        ],
      ],
      example: "Quel est le coût de la commande directe ?",
      detail:
        "Comparez une commission en pourcentage au forfait mensuel d’un site. Pensez aux frais supplémentaires de paiement, de livraison et de publicité.",
      faq: [
        {
          q: "Un stand sans tables peut-il utiliser Foody ?",
          a: "Oui. Vendez au comptoir, acceptez les retraits et choisissez les modes de commande. La vente comptoir ne nécessite pas d’ouvrir une table.",
        },
        {
          q: "Que vérifier avant d’ajouter un écran de cuisine ?",
          a: "Repérez qui reçoit la commande, les plats à afficher par poste et la façon de signaler qu’ils sont prêts. En démonstration, nous vérifions ensemble écrans, imprimantes et licences à prévoir.",
        },
      ],
    },
    bakery: {
      title:
        "Caisse pour boulangerie et pâtisserie avec précommandes en Israël",
      heading: "Une caisse pour le fournil et la boutique",
      label: "Foody POS pour les boulangeries",
      description:
        "Vendez les viennoiseries à l’unité et prenez les commandes de hallot et de gâteaux sur le site. Organisez la production selon les retraits prévus.",
      alt: "Boulangère au fournil, croissants et pain tressé à emporter",
      story: "Préparer le service du vendredi",
      steps: [
        [
          "À la pièce ou en coffret",
          "Créez un article pour la pièce et une formule pour la boîte assortie. Fixez le nombre de choix et vérifiez le prix du coffret en caisse.",
          "/help/menu/combos",
        ],
        [
          "Quand arrêter les précommandes ?",
          "Définissez les créneaux de retrait et l’heure limite sur Foody Online en fonction des fournées et du temps d’emballage.",
          "/help/orders/preorders-and-batches",
        ],
        [
          "Quelle fournée lancer en premier ?",
          "Consultez les commandes à la date et à l’heure prévues. Regroupez les quantités à préparer et retrouvez les détails de chaque commande pour la remise.",
          "/help/orders/production-planning",
        ],
      ],
      example: "Combien coûtera la caisse la première année ?",
      detail:
        "Distinguez logiciel, site, postes supplémentaires et équipement. La mise en service et la formation sont incluses chez Foody. Comparez une boutique neuve à une reprise de matériel existant.",
      faq: [
        {
          q: "Puis-je prendre les commandes de gâteaux sans changer de caisse ?",
          a: "Foody Online peut fonctionner séparément. Traitez les commandes dans son interface. Une transmission automatique à une autre caisse nécessite une vérification de compatibilité.",
        },
        {
          q: "Comment obtenir le coût d’une viennoiserie ?",
          a: "Additionnez les ingrédients de la fournée et divisez par les pièces réellement vendables. Ajoutez les emballages et les autres frais variables pour estimer la marge.",
        },
      ],
    },
  },
  en: {
    "coffee-shop": {
      title: "Coffee shop POS in Israel for the counter and tables",
      heading: "One café POS for the counter and the terrace",
      label: "Foody POS for coffee shops",
      description:
        "Use Foody Restaurant to record milk preferences at the counter and keep a table open on the terrace. Choose Foody Online to take pickup orders on your café website.",
      alt: "Counter service, a cappuccino and a barista using an espresso machine",
      story: "Ready for the morning rush?",
      steps: [
        [
          "A large latte with oat milk",
          "Set a price for each size and a surcharge for the milk option. The barista can see the customer’s choices on the order.",
          "/help/menu/variants-and-sizes",
        ],
        [
          "Coffee now, check later",
          "Take payment at the counter right away. On the terrace, open a table, add a sandwich later and split the check if needed.",
          "/help/orders/split-bills",
        ],
        [
          "Pickup before work",
          "Use Foody Online to set pickup hours and choose the items that travel well. Plan prep with the team around those times.",
          "/solutions/online-ordering",
        ],
      ],
      example: "What’s left on a coffee and pastry deal?",
      detail:
        "Enter the selling price and the cost of coffee, milk, pastry and cup. Try a different milk to see if your surcharge covers it.",
      faq: [
        {
          q: "Do I need a second POS to take orders at tables?",
          a: "You can use one device in both places at different times. To serve simultaneously, plan for a second compatible device. Foody Restaurant includes two active POS devices per location.",
        },
        {
          q: "How do I charge for an extra shot or syrup?",
          a: "Set each option as a modifier with its own surcharge. Enter a full price for each cup size so staff can see the total at the counter.",
        },
      ],
    },
    pizzeria: {
      title: "Pizzeria POS in Israel for toppings, pickup and delivery",
      heading: "A pizza POS from toppings to delivery",
      label: "Foody POS for pizzerias",
      description:
        "Sell slices at the counter, prepare whole pies for pickup and hand off deliveries. Set sizes and toppings in Foody and add a direct ordering site.",
      alt: "Pizza dough, a fresh pizza and boxes being handed to a customer",
      story: "What goes to the oven on a busy night?",
      steps: [
        [
          "Personal or family size?",
          "Set a full price for each size and a surcharge for olives or mushrooms. Before opening, check the total for a large pizza with two toppings.",
          "/help/menu/modifiers",
        ],
        [
          "Two pizzas and a drink",
          "Build a deal with one step for pizzas and another for the bottle. Limit eligible sizes and specify how many items to choose at each step.",
          "/help/menu/combos",
        ],
        [
          "Pickup or delivery",
          "Offer pickup or delivery on your Foody Online website. Set the delivery areas, order minimum and fees before publishing.",
          "/help/delivery/zones-and-schedules",
        ],
      ],
      example: "What do you keep on a two-pizza delivery?",
      detail:
        "Include dough, cheese, boxes, courier and commission. Compare the result with pickup for the same order.",
      faq: [
        {
          q: "Can I sell slices and whole pies at the same register?",
          a: "Yes. Create a separate item for slices and another with sizes for whole pies. Staff can sell a slice or take a custom order with toppings.",
        },
        {
          q: "How do I evaluate deliveries to a distant neighborhood?",
          a: "Compare courier and packaging costs with order revenue. Check each area separately to set the fee and minimum order value.",
        },
      ],
    },
    "quick-service": {
      title: "Quick-service POS for fast food and takeaway in Israel",
      heading: "A quick-service POS for the lunch rush",
      label: "Foody POS for quick service",
      description:
        "A pita with extras, a meal deal or a bag ready for pickup. Capture each choice and distinguish dine-in from takeaway at the counter.",
      alt: "Taking a counter order, a falafel pita and a bag for pickup",
      story: "From the counter to the prep station",
      steps: [
        [
          "The choices in each combo",
          "Build a meal deal with a main, a side and a drink. Make essential selections mandatory and limit extras according to your menu.",
          "/help/menu/combos",
        ],
        [
          "Here or to go?",
          "Choose the order type before prep. Two meals from the same menu can be served on a plate or packed for takeaway.",
          "/help/orders/order-types",
        ],
        [
          "Online orders during the rush",
          "Customers can order directly through Foody Online. Add Foody Restaurant to manage website and counter orders in the same system.",
          "/solutions/online-ordering",
        ],
      ],
      example: "How much does direct ordering cost?",
      detail:
        "Compare commission with a monthly website fee. Consider extra payment, courier and marketing costs too.",
      faq: [
        {
          q: "Can a stand with no tables use Foody?",
          a: "Yes. Sell at the counter, accept pickups and choose the order modes you offer. You can take counter orders without opening a table.",
        },
        {
          q: "What should I check before adding a kitchen display?",
          a: "Decide who receives the order, which dishes appear at each station and how to mark them ready. During the demo we can review compatible displays, printers and licences.",
        },
      ],
    },
    bakery: {
      title: "Bakery and pastry shop POS with preorders in Israel",
      heading: "A bakery POS from the oven to pickup",
      label: "Foody POS for bakeries",
      description:
        "Sell individual pastries at the register and take challah and cake preorders online. Plan each batch around scheduled pickups.",
      alt: "A baker at work, fresh croissants and a braided loaf ready for pickup",
      story: "Get ready for Friday’s queue",
      steps: [
        [
          "One pastry or a mixed box",
          "Offer a single pastry and a separate box with a choice of fillings. Set how many selections to allow and check the box price at the register.",
          "/help/menu/combos",
        ],
        [
          "When should you close preorders?",
          "Use Foody Online to set pickup windows and cutoff times that work with oven capacity and packing time.",
          "/help/orders/preorders-and-batches",
        ],
        [
          "Which batch comes first?",
          "Review orders by scheduled date and time. Group quantities for prep and check each order’s details again when packing and handing it over.",
          "/help/orders/production-planning",
        ],
      ],
      example: "What will your POS cost in year one?",
      detail:
        "Separate software, website, extra devices, and hardware. Foody includes setup and training. Compare fitting out a new bakery with keeping your current equipment.",
      faq: [
        {
          q: "Can I take cake orders without changing my POS?",
          a: "Use Foody Online independently and handle orders in its own dashboard. Automatic routing to an external POS needs a compatibility check.",
        },
        {
          q: "How do I cost a single pastry?",
          a: "Add up the ingredients for the batch and divide by the number of pastries you can sell. Include packaging and other variable costs when estimating margin.",
        },
      ],
    },
  },
};

// Link to the current catalogue instead of freezing a quote on a static page.
export const budgetCopy = {
  he: {
    question: {
      "coffee-shop": "כמה עולה להפעיל קופה בבית קפה?",
      pizzeria: "מה כוללת הצעת מחיר לקופה לפיצרייה?",
      "quick-service": "איך מתכננים תקציב לקופה בדלפק?",
      bakery: "מה כדאי לכלול בתקציב הקופה למאפייה?",
    },
    software: [
      "מנוי לתוכנה",
      "Foody Restaurant כולל שתי עמדות קופה פעילות לסניף. להזמנות באתר מוסיפים את Foody Online. הציוד מתומחר בנפרד.",
    ],
    setup: [
      "הקמה והדרכה כלולות במנוי",
      "ההקמה כוללת יבוא של תפריט שסיפקתם. בניית תפריט וארוחות קומבו מאפס מתומחרת בנפרד.",
    ],
    support: [
      "תמיכת פרימיום",
      "שירות לבחירתכם. בהצעת המחיר קובעים את היקף הליווי, שעות הזמינות וזמני המענה.",
    ],
  },
  fr: {
    question: {
      "coffee-shop": "Quel budget prévoir pour la caisse d’un café ?",
      pizzeria: "Que comprend le devis de caisse d’une pizzeria ?",
      "quick-service": "Quel budget prévoir pour la caisse au comptoir ?",
      bakery: "Que prévoir pour équiper la boulangerie ?",
    },
    software: [
      "Abonnement logiciel",
      "Foody Restaurant inclut deux postes actifs par établissement. Ajoutez Foody Online pour les commandes sur votre site. Le matériel est facturé séparément.",
    ],
    setup: [
      "Mise en service et formation incluses",
      "Nous importons le menu que vous fournissez. La création complète de la carte et des formules fait l’objet d’un devis distinct.",
    ],
    support: [
      "Support premium",
      "Vous choisissez cet accompagnement en option. Le devis précise les prestations, les horaires et les délais de réponse.",
    ],
  },
  en: {
    question: {
      "coffee-shop": "How much should a café budget for a POS?",
      pizzeria: "What goes into a pizzeria POS quote?",
      "quick-service": "How do you budget for a counter POS?",
      bakery: "What should a bakery include in a POS budget?",
    },
    software: [
      "Software subscription",
      "Foody Restaurant includes two active POS stations per location. Add Foody Online for website orders. Hardware is priced separately.",
    ],
    setup: [
      "Setup and training included",
      "Setup includes importing the menu you provide. Building a menu and meal deals from scratch requires a separate quote.",
    ],
    support: [
      "Premium support",
      "Choose extra support if you need it. Your quote specifies the scope, coverage hours and response times.",
    ],
  },
};
