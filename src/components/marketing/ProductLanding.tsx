import Image from "next/image";
import Link from "next/link";
import { SITE_URL, type Lang } from "@/lib/seo";
import { productLabel, productPath, type ProductSlug } from "@/lib/marketing/products";
import { productPages } from "@/lib/marketing/product-pages";
import { FOOD_COST_PATH, SUPPLIER_VARIANCE_PATH } from "@/lib/marketing/resources";
import { ui } from "@/lib/marketing/ui";
import { CallToAction, JsonLd } from "./Shared";
import Icon from "./Icon";
import styles from "./ProductLanding.module.css";

const actions = {
  he: {
    see: "לראות איך זה עובד", example: "כך זה נראה ב־Foody", enlarge: "להגדלת התמונה",
    sample: "נתוני הדגמה", more: "עוד מוצרים של Foody",
    cost: "למחשבון פוד קוסט", variance: "לבדיקת הפרשי מחירים מספקים",
  },
  fr: {
    see: "Voir dans Foody", example: "Dans Foody", enlarge: "Agrandir la capture",
    sample: "Données fictives", more: "À découvrir aussi",
    cost: "Calculer le coût d’une portion", variance: "Comparer les prix fournisseurs",
  },
  en: {
    see: "See it in Foody", example: "Inside Foody", enlarge: "View full size",
    sample: "Sample data", more: "Explore more products",
    cost: "Calculate the cost per serving", variance: "Compare supplier prices",
  },
};

/** A sales page for a product capability, with a localized screen and no separate subscription. */
export default function ProductLanding({ lang, slug }: { lang: Lang; slug: ProductSlug }) {
  const product = productPages[slug];
  const { related, offer } = product;
  const photo = product.photo(lang);
  const copy = product[lang];
  const label = productLabel(lang, slug);
  const text = actions[lang];
  const capture = product.capture(lang);
  const [width, height] = slug === "kitchen-display" ? [1536, 930]
    : slug === "recipe-costing" ? (lang === "he" ? [1440, 1000] : [1920, 1080]) : [1296, 810];
  const home = `${SITE_URL}/${lang}`;
  const url = home + productPath(slug);
  const tool = slug === "recipe-costing" ? [FOOD_COST_PATH, text.cost]
    : slug === "inventory" ? [SUPPLIER_VARIANCE_PATH, text.variance] : null;

  return (
    <main id="main-content" data-solution={slug}>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "WebPage", url, inLanguage: lang,
        name: copy.title, description: copy.description, image: SITE_URL + photo,
        about: { "@type": "Thing", name: label },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Foody", item: home },
          { "@type": "ListItem", position: 2, name: label, item: url },
        ],
      }} />
      <section className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.label}>{label}</p>
          <h1>{copy.headline}</h1>
          <p className={styles.lead}>{copy.description}</p>
          <div className={styles.actions}>
            <Link className="button button-dark" href={`/${lang}/contact${offer ? "?offer=" + offer : ""}`}>
              {ui[lang].demo}
            </Link>
            <a href="#in-foody" className={styles.jump}>{text.see}<Icon name="arrow" /></a>
          </div>
        </div>
        <div className={styles.photo}>
          <Image src={photo} alt="" fill priority sizes="(max-width: 820px) 100vw, 50vw" />
        </div>
      </section>
      <section className={styles.showcase} id="in-foody">
        <div className="shell">
          <h2>{text.example}</h2>
          <div className={styles.example}>
            <figure>
              <a className={styles.zoom} href={capture} target="_blank" rel="noopener noreferrer">
                <Image src={capture} alt={copy.caption} unoptimized
                  width={width} height={height} className={styles.capture} />
                <span>{text.enlarge}<Icon name="arrow" /></span>
              </a>
              <figcaption>{copy.caption} · {text.sample}</figcaption>
            </figure>
            <div className={styles.benefits}>
              {copy.benefits.map(([heading, detail]) => (
                <div key={heading}><h3>{heading}</h3><p>{detail}</p></div>
              ))}
              {tool && <Link className="text-link" href={`/${lang}${tool[0]}`}>{tool[1]}<Icon name="arrow" className="directional" /></Link>}
            </div>
          </div>
        </div>
      </section>
      <section className="shell section-space">
        <h2>{text.more}</h2>
        <div className={styles.related}>
          {related.map(key => (
            <Link key={key} href={`/${lang}${productPath(key)}`}>
              <div className={styles.thumbnail}>
                <Image src={productPages[key].photo(lang)} alt="" fill sizes="(max-width: 640px) 90vw, 44vw" />
              </div>
              <h3>{productLabel(lang, key)}<Icon name="arrow" className="directional" /></h3>
            </Link>
          ))}
        </div>
      </section>
      <CallToAction lang={lang} showPricing offer={offer} />
    </main>
  );
}
