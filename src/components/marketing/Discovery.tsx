import Link from "next/link";
import Image from "next/image";
import { type Lang, SITE_URL } from "@/lib/seo";
import {
  discovery,
  foodPath,
  serviceNames,
  servicePath,
  serviceSlugs,
  toolsPath,
} from "@/lib/marketing/discovery";
import { hospitality } from "@/lib/marketing/hospitality";
import { scenes, serviceCopy } from "@/lib/marketing/service-copy";
import { calculatorGroups, calculatorLabels } from "@/lib/marketing/calculator-groups";
import { sectorLabels } from "@/lib/marketing/navigation";
import { toolsUI } from "@/lib/marketing/tool-copy";
import { routes, ui } from "@/lib/marketing/ui";
import { JsonLd } from "./Shared";
import Icon from "./Icon";
import "@/app/[lang]/discovery.css";

function Collection({
  lang,
  path,
  title,
  entries,
}: {
  lang: Lang;
  path: string;
  title: string;
  entries: { name: string; href: string }[];
}) {
  const root = SITE_URL + "/" + lang;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: title,
        url: root + path,
        inLanguage: lang,
        isPartOf: { "@id": SITE_URL + "/#website" },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: entries.map(({ name, href }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            url: root + href,
          })),
        },
      }}
    />
  );
}

/** Local navigation for the food-service overview and its full-service restaurant page. */
export function SectorNavigation({ lang, restaurant = false }: { lang: Lang; restaurant?: boolean }) {
  const d = discovery[lang], labels = sectorLabels[lang], t = ui[lang];
  const root = "/" + lang;
  const name = restaurant ? t.restaurantPlan : d.sector;
  return (
    <nav className="sector-navigation" aria-label={name}>
      <strong className="sector-name">{name}</strong>
      <div>
        <a href="#main-content">{labels.overview}</a>
        {!restaurant && <a href="#business-types">{d.types}</a>}
        <a href="#features">{labels.features}</a>
        {restaurant ? <a href="#service-payment">{labels.payments}</a> : <Link href={root + routes.payments}>{labels.payments}</Link>}
        {restaurant && <a href="#opening">{{ he: "הקמה", fr: "Démarrage", en: "Setup" }[lang]}</a>}
        {restaurant ? <Link href={root + "/pricing#plan-restaurant"}>{t.pricing}</Link> : <a href="#plans">{t.pricing}</a>}
      </div>
      <Link className="button button-dark" href={root + "/contact" + (restaurant ? "?offer=restaurant" : "")}>{t.demo}</Link>
    </nav>
  );
}

/** Visible business directory with a compact variant for the homepage. */
export function ServiceDirectory({
  lang,
  variant = "related",
}: {
  lang: Lang;
  variant?: "home" | "hub" | "related";
}) {
  const d = discovery[lang],
    root = "/" + lang;
  const entries = serviceSlugs.map((key) => ({
    key,
    name: serviceNames[lang][key],
    href: servicePath(key),
  }));
  if (variant === "home")
    return (
      <nav className="shell service-shortcuts" aria-label={d.types}>
        <Link href={root + foodPath}>{d.types}</Link>
        {entries.map(({ name, href }) => (
          <Link key={href} href={root + href}>
            {name}
          </Link>
        ))}
        <Link href={root + toolsPath}>{d.tools}</Link>
      </nav>
    );
  return (
    <section className="shell service-directory" id={variant === "hub" ? "business-types" : undefined}>
      {variant === "hub" ? (
        <Collection
          lang={lang}
          path={foodPath}
          title={hospitality[lang].headline}
          entries={[{ name: sectorLabels[lang].dining, href: routes.restaurants }, ...entries]}
        />
      ) : (
        <h2>{d.choose}</h2>
      )}
      {variant === "hub" && (
        <>
          <Link className="restaurant-entry" href={root + routes.restaurants}>
            <Image src="/assets/marketing/service-tel-aviv.webp" alt="" width={1536} height={1024} sizes="(max-width:640px) 92vw, 44vw" />
            <div>
              <h2>{sectorLabels[lang].dining}</h2>
              <p>{{ he: "פתחו שולחן, שלחו הזמנה למטבח ופצלו את החשבון בסוף הארוחה.", fr: "Ouvrez une table, envoyez les plats en cuisine et partagez l’addition en fin de repas.", en: "Open a table, send orders to the kitchen and split the bill at the end of the meal." }[lang]}</p>
              <span>{ui[lang].restaurantPlan} <Icon name="arrow" className="directional" /></span>
            </div>
          </Link>
          <h2>{d.types}</h2>
        </>
      )}
      <div className="service-grid">
        {entries.map(({ key, name, href }) => (
          <Link key={href} href={root + href}>
            <Image
              src={`/assets/marketing/${scenes[key].photo}.webp`}
              alt=""
              width={720}
              height={520}
              sizes="(max-width:760px) 45vw, 23vw"
            />
            <h3>
              {name} <Icon name="arrow" className="directional" />
            </h3>
            {variant === "hub" && <p>{serviceCopy[lang][key].description}</p>}
          </Link>
        ))}
      </div>
      <div className="resource-inline-links">
        {variant === "hub" ? (
          <>
            <Link className="text-link" href={root + routes.chains}>
              {ui[lang].chains}
            </Link>
          </>
        ) : (
          <Link className="text-link" href={root + foodPath}>
            {d.all}
          </Link>
        )}
        <Link className="text-link" href={root + toolsPath}>
          {d.tools}
        </Link>
      </div>
    </section>
  );
}

/** Switch between paired calculators using their original, crawlable destinations. */
export function CalculatorModes({ lang, current }: { lang: Lang; current: string }) {
  const group = calculatorGroups(lang).find(g => g.links.some(link => link.href === current));
  if (!group || group.links.length < 2) return null;
  return (
    <nav className="calculator-modes" aria-label={group.title}>
      {group.links.map(({ href, name }) => (
        <Link key={href} href={`/${lang}${href}`} aria-current={current === href ? "page" : undefined}>
          {name}
        </Link>
      ))}
    </nav>
  );
}

/** Four tasks with direct, server-rendered links to all six calculators. */
export function ToolLinks({ lang, current }: { lang: Lang; current?: string }) {
  const root = "/" + lang;
  const groups = calculatorGroups(lang);
  if (current) return (
    <section className="shell related-section">
      <h2>{calculatorLabels[lang].other}</h2>
      <div>
        {groups.filter(g => !g.links.some(link => link.href === current)).map(group => (
          <Link key={group.key} href={root + group.links[0].href}>
            {group.title} <Icon name="arrow" className="directional" />
          </Link>
        ))}
        <Link href={root + toolsPath}>
          {discovery[lang].see} <Icon name="arrow" className="directional" />
        </Link>
      </div>
    </section>
  );
  return (
    <div className="shell tools-directory">
      <Collection lang={lang} path={toolsPath} title={toolsUI[lang].title} entries={groups.flatMap(g => g.links)} />
      {groups.map(group => (
        <section key={group.key} data-tool-group={group.key}>
          <h2>{group.title}</h2>
          <div>
            <p>{group.text}</p>
            <div className="resource-inline-links">
              {group.links.map(link => (
                <Link className="text-link" key={link.href} href={root + link.href}>{link.name}</Link>
              ))}
              {group.key === "budget" && <Link className="text-link" href={root + "/pricing"}>{ui[lang].pricing}</Link>}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
